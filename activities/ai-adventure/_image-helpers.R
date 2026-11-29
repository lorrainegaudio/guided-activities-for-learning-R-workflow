# The game reads image filenames and alternative text from one editable list.
# Run by index.qmd while rendering; this does not generate or download images.
adventure_image_slots <- yaml::read_yaml("images/image-slots.yml")$slots

adventure_image_escape <- function(text) {
  text <- if (is.null(text)) "" else as.character(text)
  for (pair in list(c("&", "&amp;"), c('"', "&quot;"),
                    c("<", "&lt;"), c(">", "&gt;"))) {
    text <- gsub(pair[1], pair[2], text, fixed = TRUE)
  }
  text
}

adventure_image <- function(id) {
  slot <- adventure_image_slots[[id]]
  if (is.null(slot)) stop("Unknown adventure image slot: ", id)
  path <- slot$file
  if (!is.null(path) && file.exists(path)) {
    # A replacement approved image should appear after the next render/refresh.
    version <- unname(tools::md5sum(path))
    paste0('<img src="', adventure_image_escape(path), '?v=', version,
           '" alt="', adventure_image_escape(slot$alt),
           '" loading="lazy" decoding="async">')
  } else {
    label <- if (id %in% c("paladin", "tinkerer", "bard", "rogue")) {
      "Portrait to come"
    } else if (startsWith(id, "scene-")) {
      "Scene illustration to come"
    } else {
      "Image to come"
    }
    paste0('<span class="adventure-image-slot" aria-hidden="true">', label, '</span>')
  }
}
