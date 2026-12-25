-- Quarto hides its right margin below Bootstrap's md breakpoint.
-- Use the same headings for a keyboard-accessible menu on small screens.
function Pandoc(doc)
  if not quarto.doc.is_format("html") then return end

  local headings = {}
  doc:walk({ Header = function(h)
    if h.level >= 2 and h.level <= PANDOC_WRITER_OPTIONS.toc_depth
       and h.identifier ~= "" and not h.classes:includes("unlisted") then
      table.insert(headings, h)
    end
  end })
  if #headings == 0 then return end

  local i = 1
  local function outline(level)
    local items = {}
    while headings[i] and headings[i].level >= level do
      local h = headings[i]
      local item = {pandoc.Plain({pandoc.Link(h.content, "#" .. h.identifier)})}
      i = i + 1
      if headings[i] and headings[i].level > h.level then
        table.insert(item, outline(headings[i].level))
      end
      table.insert(items, item)
    end
    return pandoc.BulletList(items)
  end

  doc.blocks:insert(1, pandoc.RawBlock("html", [[
<details class="activity-toc d-md-none d-print-none mb-3 border-start border-primary border-3 ps-3">
<summary class="fw-bold text-primary">On this page</summary>
<nav aria-label="On this page">]]))
  doc.blocks:insert(2, outline(2))
  doc.blocks:insert(3, pandoc.RawBlock("html", "</nav></details>"))
  return doc
end
