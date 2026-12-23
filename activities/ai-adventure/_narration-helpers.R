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

# Keys match the starting tiles. Keep this order even when a clip is absent.
adventure_opening_parts <- c(
  learner = "01-learner", personalLife = "02-personal-life",
  colleagues = "03-colleagues", instructor = "04-course-instructor",
  university = "05-university", society = "06-society"
)

# Look up only authored passages. The browser never probes for missing audio.
adventure_clips <- function(folder, stems) {
  paths <- file.path("audio/narration", folder, paste0(stems, ".mp3"))
  keep <- file.exists(paths) & file.size(paths) > 0
  if (!any(keep)) return(list())
  hashes <- unname(tools::md5sum(paths[keep]))
  urls <- setNames(paste0(paths[keep], "?v=", hashes), names(stems)[keep])
  as.list(urls[!is.na(hashes)])
}

adventure_narration_map <- function(config) {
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
    clips <- adventure_clips(folder, setNames(keys, keys))
    if (length(clips)) recordings[[scene$id]] <- clips
  }
  for (character in config$characters) {
    clips <- adventure_clips(file.path("characters", character$id), adventure_opening_parts)
    if (length(clips)) recordings$characters[[character$id]] <- clips
  }
  recordings
}
