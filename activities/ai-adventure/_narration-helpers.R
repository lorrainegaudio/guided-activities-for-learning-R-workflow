# Permanent numbers from vignettes/_NN-<id>.qmd. Never renumber for a shorter run.
adventure_scene_numbers <- c(
  "tenacity-1" = 1L, "tenacity-2" = 2L,
  "transparency-1" = 3L, "transparency-2" = 4L,
  "courage-1" = 5L, "courage-2" = 6L,
  "autonomy-1" = 7L, "autonomy-2" = 8L,
  "open-mindedness-1" = 9L, "open-mindedness-2" = 10L,
  "curiosity-1" = 11L, "curiosity-2" = 12L,
  "thoroughness-1" = 13L, "thoroughness-2" = 14L
)

# Keys match the six opening story passages. Keep this order even when a clip is absent.
adventure_opening_parts <- c(
  learner = "01-learner", personalLife = "02-personal-life",
  colleagues = "03-colleagues", instructor = "04-course-instructor",
  university = "05-university", society = "06-society"
)

# Look up only authored passages. The browser never probes for missing audio.
adventure_narration_map <- function(config, lookup) {
  recordings <- list()
  for (scene in config$vignettes) {
    number <- adventure_scene_numbers[scene$id]
    if (is.na(number)) next
    folder <- sprintf("%02d-%s", number, scene$id)
    keys <- "scene"
    for (choice in scene$choices) {
      fixed <- paste0("outcome-", choice$id)
      if (!identical(choice$narration, FALSE)) keys <- c(keys, fixed)
      for (character_id in names(choice$fixedByCharacter)) {
        keys <- c(keys, paste0(fixed, "-", character_id))
      }
      # An outdated immediate take must never suppress a separate chance story.
      for (result in choice$dice$outcomes) {
        keys <- c(keys, paste0("rolls/", choice$id, "-", result$id))
      }
    }
    clips <- lookup(folder, setNames(keys, keys))
    if (length(clips)) recordings[[scene$id]] <- clips
  }
  for (character in config$characters) {
    clips <- lookup(file.path("characters", character$id), adventure_opening_parts)
    if (length(clips)) recordings$characters[[character$id]] <- clips
  }
  recordings
}

# Use the same approved static files for ordinary builds and local playtesting.
# A changed story or recording stays readable while its replacement is pending.
adventure_release_audio <- function(config) {
  media <- list(narration = list(), cues = list())
  if (!isTRUE(config$narrationEnabled)) return(media)
  manifest <- jsonlite::read_json("audio/narration/narration.yml")
  if (!identical(manifest$content_version, config$contentVersion)) return(media)
  matches <- function(path, hash) {
    file.exists(path) && file.size(path) > 0 &&
      identical(digest::digest(file = path, algo = "sha256"), hash)
  }
  checked_url <- function(path, hash) {
    if (matches(path, hash)) paste0(path, "?v=", substr(hash, 1L, 16L))
  }
  verified <- vapply(names(manifest$source_files), function(src) {
    matches(src, manifest$source_files[[src]])
  }, logical(1))
  clips <- manifest$approved_clips
  names(clips) <- vapply(clips, function(clip) clip$final_audio_path, "")
  url <- function(path) {
    clip <- clips[[path]]
    if (is.null(clip) || !isTRUE(verified[clip$source_qmd])) return(NULL)
    checked_url(file.path("audio/narration", path), clip$final_audio_sha256)
  }
  lookup <- function(folder, stems) {
    if (startsWith(folder, "characters/")) {
      if (!isTRUE(config$narrateStartingStories)) return(list())
      path <- file.path(folder, "opening.mp3")
      opening <- url(path)
      if (is.null(opening)) return(list())
      return(list(opening = opening, starts = clips[[path]]$starts))
    }
    found <- list()
    for (key in names(stems)) {
      found[[key]] <- url(file.path(folder, paste0(stems[[key]], ".mp3")))
    }
    found
  }
  media$narration <- adventure_narration_map(config, lookup)
  media$narration$welcome <- url("welcome.mp3")
  for (character in config$characters) {
    id <- character$id
    media$narration$cardPreviews[[id]] <- url(file.path("characters", id, "preview.mp3"))
  }
  # Each ending already contains the common fireside paragraph and effects.
  if (isTRUE(verified["_conclusion.qmd"])) {
    for (profile in yaml::read_yaml("endings.yml")$profiles) {
      id <- profile$id
      media$narration$epilogues[[id]] <- url(paste0("epilogues/", id, ".mp3"))
    }
  }
  announcements <- jsonlite::read_json("audio/characters/sources.json")
  for (clip in announcements$clips) {
    id <- clip$character
    if (identical(clip$audio_path, paste0(id, ".mp3"))) {
      media$cues[[id]] <- checked_url(file.path("audio/characters", clip$audio_path), clip$audio_sha256)
    }
  }
  media
}


# Only the local book preview sets this output folder. Staging paths stay in
# ignored files under .quarto and never appear in the rendered game.
adventure_review_copy <- function(config, staging, path, hash) {
  output <- Sys.getenv("AI_ADVENTURE_REVIEW_OUTPUT")
  if (!nzchar(output) || is.null(hash)) return(NULL)
  matches <- function(p) file.exists(p) && file.size(p) > 0 &&
    identical(digest::digest(file = p, algo = "sha256"), hash)
  from <- file.path(staging, path)
  if (!matches(from)) return(NULL)
  url <- file.path("review", config$contentVersion, path)
  to <- file.path(output, url)
  if (!matches(to)) {
    dir.create(dirname(to), recursive = TRUE, showWarnings = FALSE)
    if (!file.copy(from, to, overwrite = TRUE) || !matches(to)) return(NULL)
  }
  paste0(url, "?v=", substr(hash, 1L, 16L))
}

# Make a single seekable timeline from the six verified masters. The paragraph
# pauses are already in the recordings. No speech is synthesized at render time.
adventure_review_story <- function(config, staging, folder, takes, encoder) {
  ids <- vapply(config$meters, function(m) m$id, "")
  if (!setequal(names(takes), ids)) return(list())
  takes <- takes[ids]
  masters <- file.path(staging, "originals", folder, paste0(adventure_opening_parts[ids], ".wav"))
  for (i in seq_along(masters)) {
    if (!file.exists(masters[i]) ||
        !identical(digest::digest(file = masters[i], algo = "sha256"), takes[[i]]$wav_sha256))
      return(list())
  }
  durations <- vapply(takes, function(take) take$duration, numeric(1))
  offsets <- unname(cumsum(c(0, head(durations, -1))))
  url <- file.path("review", config$contentVersion, "audio/narration", folder, "opening.mp3")
  target <- file.path(Sys.getenv("AI_ADVENTURE_REVIEW_OUTPUT"), url)
  dir.create(dirname(target), recursive = TRUE, showWarnings = FALSE)
  tmp <- tempfile(tmpdir = dirname(target), fileext = ".mp3")
  on.exit(unlink(tmp), add = TRUE)
  args <- c("-nostdin", "-v", "error", "-xerror", as.vector(rbind("-i", shQuote(masters))),
            "-filter_complex", paste0("concat=n=", length(ids), ":v=0:a=1"),
            "-codec:a", "libmp3lame", "-b:a", "96k", shQuote(tmp))
  if (system2(encoder, args) != 0L || !file.exists(tmp) || file.size(tmp) < 1000L ||
      !file.rename(tmp, target)) return(list())
  list(opening = paste0(url, "?v=", unname(tools::md5sum(target))), starts = offsets)
}

adventure_review_batch <- function(config, staging, openings = FALSE, encoder = "") {
  meta <- jsonlite::read_json(file.path(staging, "narration.yml"))
  if (!identical(meta$version, config$contentVersion)) return(list())
  inputs <- jsonlite::read_json(file.path(staging, "checks", "source-files.json"))
  files <- setNames(meta$recordings, vapply(meta$recordings, function(x) x$mp3, ""))
  if (openings) {
    if (!nzchar(encoder) || file.access(encoder, 1L) != 0L) {
      message("Character story assembly needs FFmpeg in the listening preview.")
      return(list())
    }
    config$vignettes <- list()
  } else {
    config$characters <- list()
  }
  lookup <- function(folder, stems) {
    if (startsWith(folder, "characters/")) {
      if (!isTRUE(config$narrateStartingStories)) return(list())
      path <- file.path(folder, "opening.mp3")
      opening <- url(path)
      if (is.null(opening)) return(list())
      return(list(opening = opening, starts = clips[[path]]$starts))
    }
    found <- list()
    for (key in names(stems)) {
      found[[key]] <- url(file.path(folder, paste0(stems[[key]], ".mp3")))
    }
    found
  }
  media$narration <- adventure_narration_map(config, lookup)
  media$narration$welcome <- url("welcome.mp3")
  for (character in config$characters) {
    id <- character$id
    media$narration$cardPreviews[[id]] <- url(file.path("characters", id, "preview.mp3"))
  }
  # Each ending already contains the common fireside paragraph and effects.
  if (isTRUE(verified["_conclusion.qmd"])) {
    for (profile in yaml::read_yaml("endings.yml")$profiles) {
      id <- profile$id
      media$narration$epilogues[[id]] <- url(paste0("epilogues/", id, ".mp3"))
    }
  }
  announcements <- jsonlite::read_json("audio/characters/sources.json")
  for (clip in announcements$clips) {
    id <- clip$character
    if (identical(clip$audio_path, paste0(id, ".mp3"))) {
      media$cues[[id]] <- checked_url(file.path("audio/characters", clip$audio_path), clip$audio_sha256)
    }
  }
  media
}


# Only the local book preview sets this output folder. Staging paths stay in
# ignored files under .quarto and never appear in the rendered game.
adventure_review_copy <- function(config, staging, path, hash) {
  output <- Sys.getenv("AI_ADVENTURE_REVIEW_OUTPUT")
  if (!nzchar(output) || is.null(hash)) return(NULL)
  matches <- function(p) file.exists(p) && file.size(p) > 0 &&
    identical(digest::digest(file = p, algo = "sha256"), hash)
  from <- file.path(staging, path)
  if (!matches(from)) return(NULL)
  url <- file.path("review", config$contentVersion, path)
  to <- file.path(output, url)
  if (!matches(to)) {
    dir.create(dirname(to), recursive = TRUE, showWarnings = FALSE)
    if (!file.copy(from, to, overwrite = TRUE) || !matches(to)) return(NULL)
  }
  paste0(url, "?v=", substr(hash, 1L, 16L))
}

# Make a single seekable timeline from the six verified masters. The paragraph
# pauses are already in the recordings. No speech is synthesized at render time.
adventure_review_story <- function(config, staging, folder, takes, encoder) {
  ids <- vapply(config$meters, function(m) m$id, "")
  if (!setequal(names(takes), ids)) return(list())
  takes <- takes[ids]
  masters <- file.path(staging, "originals", folder, paste0(adventure_opening_parts[ids], ".wav"))
  for (i in seq_along(masters)) {
    if (!file.exists(masters[i]) ||
        !identical(digest::digest(file = masters[i], algo = "sha256"), takes[[i]]$wav_sha256))
      return(list())
  }
  durations <- vapply(takes, function(take) take$duration, numeric(1))
  offsets <- unname(cumsum(c(0, head(durations, -1))))
  url <- file.path("review", config$contentVersion, "audio/narration", folder, "opening.mp3")
  target <- file.path(Sys.getenv("AI_ADVENTURE_REVIEW_OUTPUT"), url)
  dir.create(dirname(target), recursive = TRUE, showWarnings = FALSE)
  tmp <- tempfile(tmpdir = dirname(target), fileext = ".mp3")
  on.exit(unlink(tmp), add = TRUE)
  args <- c("-nostdin", "-v", "error", "-xerror", as.vector(rbind("-i", shQuote(masters))),
            "-filter_complex", paste0("concat=n=", length(ids), ":v=0:a=1"),
            "-codec:a", "libmp3lame", "-b:a", "96k", shQuote(tmp))
  if (system2(encoder, args) != 0L || !file.exists(tmp) || file.size(tmp) < 1000L ||
      !file.rename(tmp, target)) return(list())
  list(opening = paste0(url, "?v=", unname(tools::md5sum(target))), starts = offsets)
}

adventure_review_batch <- function(config, staging, openings = FALSE, encoder = "") {
  meta <- jsonlite::read_json(file.path(staging, "narration.yml"))
  if (!identical(meta$version, config$contentVersion)) return(list())
  inputs <- jsonlite::read_json(file.path(staging, "checks", "source-files.json"))
  files <- setNames(meta$recordings, vapply(meta$recordings, function(x) x$mp3, ""))
  if (openings) {
    if (!nzchar(encoder) || file.access(encoder, 1L) != 0L) {
      message("Character story assembly needs FFmpeg in the listening preview.")
      return(list())
    }
    config$vignettes <- list()
  } else {
    config$characters <- list()
    # The staged 01B and 01C recordings replace the two held takes in preview.
    first <- which(vapply(config$vignettes, function(x) x$id == "tenacity-1", logical(1)))
    if (length(first)) {
      for (j in seq_along(config$vignettes[[first]]$choices)) {
        if (config$vignettes[[first]]$choices[[j]]$id %in% c("b", "c"))
          config$vignettes[[first]]$choices[[j]]$narration <- NULL
      }
    }
  }
  lookup <- function(folder, stems) {
    src <- if (openings) paste0("characters/_", basename(folder), ".qmd") else
      paste0("vignettes/_", folder, ".qmd")
    if (!file.exists(src) || !identical(digest::digest(file = src, algo = "sha256"), inputs[[src]])) {
      message("Skipping recordings for changed text in ", src)
      return(list())
    }
    clips <- list()
    for (meter in names(stems)) {
      path <- file.path("audio/narration", folder, paste0(stems[[meter]], ".mp3"))
      take <- files[[path]]
      if (!identical(take$source, src)) next
      if (openings && (!identical(take$character, basename(folder)) ||
          !identical(take$section, sprintf('.starting-rationale[data-meter="%s"]', meter)))) next
      if (openings) {
        clips[[meter]] <- take
      } else {
        clips[[meter]] <- adventure_review_copy(config, staging, path, take$mp3_sha256)
      }
    }
    if (openings) return(adventure_review_story(config, staging, folder, clips, encoder))
    clips
  }
  adventure_narration_map(config, lookup)
}

# Short spoken names are selection sounds, separate from story replay.
adventure_review_cues <- function(config, staging) {
  info <- jsonlite::read_json(file.path(staging, "audio/characters/sources.json"))
  if (!identical(info$speech$voice, "am_michael")) return(list())
  ids <- vapply(config$characters, function(x) x$id, "")
  clips <- list()
  for (take in info$clips) {
    id <- take$character
    if (!id %in% ids || !identical(take$audio_path, paste0(id, ".mp3"))) next
    path <- file.path("audio/characters", take$audio_path)
    clips[[id]] <- adventure_review_copy(config, staging, path, take$audio_sha256)
  }
  clips
}

# The chimes, page turn, fire and Michael's voice share one player. Only the
# story paragraphs belong in the recording, never the tiles or instructions.
adventure_review_welcome <- function(config, staging) {
  path <- "audio/narration/welcome.mp3"
  if (!file.exists(file.path(staging, path))) return(list())
  meta <- jsonlite::read_json(file.path(staging, "narration.yml"))
  if (!identical(meta$version, config$contentVersion) || length(meta$recordings) != 1L)
    return(list())
  take <- meta$recordings[[1L]]
  if (!identical(take$clip, "welcome") || !identical(take$mp3, path) ||
      !identical(take$voice, "am_michael") || !identical(take$source, "source/Fireside-Opening-V2.txt"))
    return(list())
  source_file <- file.path(staging, take$source)
  if (!identical(digest::digest(file = source_file, algo = "sha256"), take$source_sha256))
    return(list())
  script <- readLines(source_file, warn = FALSE, encoding = "UTF-8")
  lines <- readLines("_welcome.qmd", warn = FALSE, encoding = "UTF-8")
  start <- match("::::: {.adventure-welcome-story}", lines)
  if (is.na(start)) return(list())
  story <- lines[start:length(lines)]
  end <- match(":::::", story)
  if (is.na(end)) return(list())
  paragraphs <- grep("^<p>.*</p>$", story[seq_len(end)], value = TRUE)
  if (!length(paragraphs) ||
      !identical(paragraphs, paste0("<p>", script[nzchar(script)], "</p>"))) {
    message("Skipping the fireside recording because the opening text has changed.")
    return(list())
  }
  list(welcome = adventure_review_copy(config, staging, path, take$mp3_sha256))
}

# Use the installed card descriptions in optional staging reviews too.
# Their source is independent of the six passages in each character's opening.
adventure_review_cards <- function(config, staging) {
  inventory <- jsonlite::read_json(file.path(staging, "audio/narration/narration.yml"))
  ids <- vapply(config$characters, function(character) character$id, "")
  clips <- list()
  for (take in inventory$approved_clips) {
    if (!identical(take$clip, "preview") || !identical(take$content_version, config$contentVersion) ||
        !identical(take$source_section, ".character-description")) next
    id <- take$character
    if (!id %in% ids) next
    path <- file.path("characters", id, "preview.mp3")
    source <- paste0("characters/_", id, ".qmd")
    if (!identical(take$final_audio_path, path) || !identical(take$source_qmd, source)) next
    lines <- readLines(file.path(staging, source), warn = FALSE, encoding = "UTF-8")
    start <- match("::: {.character-description}", lines)
    if (is.na(start)) next
    body <- lines[seq_along(lines) > start]
    end <- match(":::", body)
    if (is.na(end)) next
    text <- paste0(trimws(paste(body[seq_len(end - 1L)], collapse = "\n")), "\n")
    if (!identical(digest::digest(text, algo = "sha256", serialize = FALSE), take$source_sha256)) next
    clips[[id]] <- adventure_review_copy(config, staging, file.path("audio/narration", path),
                                         take$final_audio_sha256)
  }
  clips
}

# One continuous review mix per score-selected ending. If the shared passage
# changes, hold all mixes. A changed epilogue or missing file holds only its mix.
adventure_review_epilogues <- function(config, staging) {
  inventory <- jsonlite::read_json(file.path(staging, "narration.yml"))
  shared <- inventory$shared_closing
  matches <- function(path, hash) {
    file.exists(path) && identical(digest::digest(file = path, algo = "sha256"), hash)
  }
  verified_script <- function(take, id) {
    path <- paste0("source/scripts/", id, ".txt")
    identical(take$clip, id) && identical(take$voice, "am_michael") &&
      isTRUE(take$playback_rate == 1) && identical(take$source_script, path) &&
      matches(file.path(staging, path), take$script_sha256)
  }
  if (!identical(inventory$version, config$contentVersion) ||
      !identical(inventory$batch, paste0(config$contentVersion, "-epilogues")) ||
      !verified_script(shared, "shared-closing")) return(list())

  script <- readLines(file.path(staging, shared$source_script), encoding = "UTF-8")
  lines <- readLines("_conclusion.qmd", encoding = "UTF-8")
  start <- match('<div class="adventure-closing-text">', lines)
  end <- which(lines == "</div>" & seq_along(lines) > start)[1L]
  if (is.na(start) || is.na(end) ||
      !identical(grep("^<p>.*</p>$", lines[start:end], value = TRUE), paste0("<p>", script, "</p>"))) {
    message("Skipping epilogue mixes because the shared closing has changed.")
    return(list())
  }

  read_mix <- function(take, id) {
    source <- paste0("endings/", id, ".qmd")
    path <- paste0("audio/narration/epilogues/", id, ".mp3")
    check <- take$checks
    if (!identical(take$source, source) || !identical(take$section, ".epilogue-passage") ||
        !matches(source, take$source_sha256) || !verified_script(take, id) ||
        !identical(take$mp3, path) || !identical(take$closing_script_sha256, shared$script_sha256) ||
        !identical(take$shared_master_sha256, shared$clean_sha256) ||
        !isTRUE(check$full_decode) || !isTRUE(check$verified_clean_story) ||
        !isTRUE(check$identical_closing_stem) || !isTRUE(check$closing_instances == 1) ||
        !isTRUE(check$book_instances == 1)) return(NULL)
    adventure_review_copy(config, staging, path, take$mp3_sha256)
  }
  clips <- list()
  for (take in inventory$recordings) {
    id <- take$clip
    if (!isTRUE(grepl("^[a-z0-9-]+$", id))) next
    clips[[id]] <- tryCatch(read_mix(take, id), error = function(e) NULL)
  }
  clips
}


# A missing or unreadable package must not disable the other listening copies.
adventure_review_map <- function(config) {
  preview <- list(narration = list(), cues = list())
  pointer <- "../../.quarto/adventure-narration-review.txt"
  if (!nzchar(Sys.getenv("AI_ADVENTURE_REVIEW_OUTPUT")) || !file.exists(pointer)) return(preview)
  read_batch <- function(path, load, ...) {
    if (!length(path) || is.na(path) || !dir.exists(path)) return(list())
    tryCatch(load(config, path, ...), error = function(e) {
      message("Skipping audio review batch: ", conditionMessage(e))
      list()
    })
  }
  gameplay <- readLines(pointer, n = 1L, warn = FALSE)
  preview$narration <- read_batch(gameplay, adventure_review_batch)
  if (length(gameplay) && nzchar(gameplay)) {
    welcome <- read_batch(paste0(gameplay, "-welcome"), adventure_review_welcome)
    preview$narration$welcome <- welcome$welcome
    mixes <- read_batch(paste0(gameplay, "-epilogues"), adventure_review_epilogues)
    if (length(mixes)) preview$narration$epilogues <- mixes
  }
  cards <- read_batch(".", adventure_review_cards)
  if (length(cards)) preview$narration$cardPreviews <- cards
  extra <- "../../.quarto/adventure-openings-review.txt"
  if (file.exists(extra)) {
    roots <- readLines(extra, n = 3L, warn = FALSE)
    encoder <- if (length(roots) >= 3L) roots[3] else Sys.which("ffmpeg")
    openings <- read_batch(roots[1], adventure_review_batch, openings = TRUE, encoder = encoder)
    preview$narration$characters <- openings$characters
    if (length(openings$characters)) preview$cues <- read_batch(roots[2], adventure_review_cues)
  }
  preview
}
