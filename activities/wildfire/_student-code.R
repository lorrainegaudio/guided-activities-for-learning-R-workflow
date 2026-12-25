# Read the named R chunks in a blank student copy. Treat code as text.
# Only the student copy contains the exercise code. Each guide displays it
# without executing any blanks or hidden student setup.
wildfire_blocks <- function(file) {
  lines <- readLines(file, encoding = "UTF-8", warn = FALSE)
  starts <- grep("^```\\{r([ ,}]|$)", lines)
  keys <- sub("^```\\{r ([a-z0-9-]+)\\}$", "\\1", lines[starts])
  if (!length(keys) || anyDuplicated(keys) || any(!grepl("^wf-[abc]-[0-9-]+-(code|check)$", keys))) {
    stop("Each R chunk in ", file, " needs a unique Wildfire label.")
  }
  output <- lapply(starts, function(start) {
    end <- which(seq_along(lines) > start & lines == "```")[1L]
    if (is.na(end) || end <= start + 1 || any(starts > start & starts < end)) {
      stop("Check the code fence at line ", start, " of ", file)
    }
    code <- lines[seq.int(start + 1L, end - 1L)]
    # Keep Quarto chunk options in the QMD only.
    code <- code[!grepl("^#\\|", code)]
    if (!length(code)) stop("Missing code at line ", start, " of ", file)
    code
  })
  names(output) <- keys
  next_block <- 1L
  function(key = NULL) {
    if (is.null(key)) {
      if (next_block != length(output) + 1L) stop("Some student chunks were omitted from the guide.")
      return(invisible(NULL))
    }
    if (next_block > length(output) || !identical(key, keys[next_block])) {
      stop("Check the order and labels of the student code at ", key, " in ", file)
    }
    next_block <<- next_block + 1L
    cat("\n```r\n", paste(output[[key]], collapse = "\n"), "\n```\n\n", sep = "")
  }
}
