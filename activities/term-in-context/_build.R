# Validate the bank while rendering. No examples or student input are evaluated.
quest_bank <- function(path = "_practice-terms.yml") {
  bank <- yaml::read_yaml(path, eval.expr = FALSE)
  if (!length(bank)) stop("Review Quest needs at least one question.")
  text <- function(x) is.character(x) && length(x) == 1L && !is.na(x) && nzchar(trimws(x))
  ids <- vapply(seq_along(bank), function(i) {
    q <- bank[[i]]
    valid <- is.list(q) && is.numeric(q$id) && length(q$id) == 1L &&
      is.finite(q$id) && q$id > 0 && q$id == floor(q$id) &&
      text(q$scenario) && text(q$prompt) && (is.null(q$code) || text(q$code)) &&
      identical(names(q$choices), LETTERS[1:4]) && text(q$correct) &&
      q$correct %in% names(q$choices) &&
      all(vapply(q$choices, function(x) is.list(x) && text(x$term) && text(x$feedback), logical(1)))
    if (!valid) stop("Check the scenario, choices, key and feedback for Review Quest item ", i)
    q$id
  }, numeric(1))
  if (anyDuplicated(ids)) stop("Use a different id for each Review Quest item.")
  bank
}

quest_assets <- function() {
  # Inline the assets so file previews need no server, request or special book build.
  asset <- function(file) paste(readLines(file, encoding = "UTF-8"), collapse = "\n")
  data <- jsonlite::toJSON(quest_bank(), auto_unbox = TRUE)
  data <- gsub("<", "\\u003c", data, fixed = TRUE)
  cat("\n```{=html}\n<style>\n", asset("quest.css"), "\n</style>\n",
      '<script id="rq-bank" type="application/json">', data, "</script>\n",
      "<script>\n", asset("quest.js"), "\n</script>\n```\n\n", sep = "")
}
