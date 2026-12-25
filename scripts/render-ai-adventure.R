# Include the nested activity in ordinary book builds without adding a chapter.
# Quarto runs this script from the book project directory.
output_files <- strsplit(Sys.getenv("QUARTO_PROJECT_OUTPUT_FILES"), "\n", fixed = TRUE)[[1]]
render_all <- identical(Sys.getenv("QUARTO_PROJECT_RENDER_ALL"), "1")

# The book accepts the existing activity folder as a sidebar entry. Explicitly
# name its generated file so local previews also open the game, including from
# previous/next links. Run on partial renders as well as complete book builds.
for (page in output_files[endsWith(output_files, ".html")]) {
  html <- rawToChar(readBin(page, "raw", n = file.size(page)))
  fixed <- gsub('href="((?:\\.\\.?/)*activities/ai-adventure/)"',
                'href="\\1index.html"', html, perl = TRUE, useBytes = TRUE)
  if (!identical(charToRaw(html), charToRaw(fixed))) writeBin(charToRaw(fixed), page)
}

# A nested activity index is not the book home page.
home <- file.path(Sys.getenv("QUARTO_PROJECT_OUTPUT_DIR", "_book"), "index.html")
if (!render_all && !any(normalizePath(output_files, mustWork = FALSE) ==
                        normalizePath(home, mustWork = FALSE))) quit(status = 0)
if (identical(Sys.getenv("AI_ADVENTURE_CHILD_RENDER"), "1")) {
  stop("The activity build unexpectedly re-entered the book post-render script.")
}

book_root <- normalizePath(getwd(), mustWork = TRUE)
book_output <- Sys.getenv("QUARTO_PROJECT_OUTPUT_DIR", "_book")
book_output <- normalizePath(book_output, mustWork = TRUE)
activity_root <- file.path(book_root, "activities", "ai-adventure")
activity_output <- file.path(book_output, "activities", "ai-adventure")
quarto_bin <- Sys.which("quarto")
if (!nzchar(quarto_bin)) stop("Quarto is required to build the AI Adventure.")

# Let the child project establish its own build context and profile.
quarto_project_vars <- grep("^QUARTO_PROJECT_", names(Sys.getenv()), value = TRUE)
Sys.unsetenv(c(quarto_project_vars, "QUARTO_PROFILE"))
Sys.setenv(AI_ADVENTURE_CHILD_RENDER = "1")
# Only the book's local adventure-preview profile can use the listening copies.
Sys.unsetenv("AI_ADVENTURE_REVIEW_OUTPUT")
if (identical(book_output, file.path(book_root, ".quarto", "adventure-preview")) &&
    identical(Sys.getenv("AI_ADVENTURE_STAGED_AUDIO"), "1")) {
  Sys.setenv(AI_ADVENTURE_REVIEW_OUTPUT = activity_output)
}
setwd(activity_root)
message("Building Human-Centered AI Adventure into ", activity_output)
status <- system2(quarto_bin, c("render", "index.qmd", "--to", "html",
                               "--output-dir", shQuote(activity_output), "--no-clean"))
if (!identical(status, 0L)) stop("The AI Adventure build failed; do not publish this incomplete book build.")
if (!file.exists(file.path(activity_output, "index.html"))) {
  stop("The AI Adventure build did not produce index.html.")
}
