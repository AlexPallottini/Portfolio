---
language: en
slug: series-calendar
title: Series Calendar
summary: A desktop application for organizing weekly series release schedules, with local persistence, asynchronous
  image loading, portable backups and a bilingual interface.
category: Desktop application
status: completed
source: private
technologies:
- Python
- PySide6 / Qt
- JSON
- PyInstaller
cover:
  src: media/projects/series-calendar/week-dark.webp
  alt: Empty weekly calendar in dark mode
gallery:
- src: media/projects/series-calendar/today-dark.webp
  alt: Daily view with no scheduled series, dark mode
- src: media/projects/series-calendar/week-light.webp
  alt: Empty weekly calendar in light mode
- src: media/projects/series-calendar/manage-series.webp
  alt: Series management window with search, import and export controls
- src: media/projects/series-calendar/settings.webp
  alt: Language, appearance and storage settings (v1.0.1)
- src: media/projects/series-calendar/architecture-en.svg
  alt: 'Conceptual architecture: interface, coordination, persistence, images and backups'
links:
  download: https://github.com/AlexPallottini/Series-Calendar/releases/latest/download/Series-Calendar-Windows.zip
featured: true
order: 10
published: true
example: false
---

## Overview

Series Calendar is a free Windows desktop application for maintaining a personal schedule of weekly series releases. Titles, release days and times, viewing links and cover images are entered manually. Originally built as a calendar for a specific genre and everyday personal use, it was generalized and packaged for public distribution.

**Release:** v1.0.1 · Windows x64 · Private source code.

## Features

- Daily and weekly calendar views, with tools to add, edit, search and delete series.
- Local and remote cover images, English and Spanish interfaces, and persistent light and dark themes.
- Portable ZIP calendar backups and compatibility with backups from Anime Calendar v0.1.2.
- Local data storage, cache management and a bilingual user guide.

## Architecture & engineering decisions

The application retains a local Python/Qt architecture instead of introducing accounts, a remote backend or an external database. UI coordination, models and validation, storage, image processing, backups, preferences and distribution have separate responsibilities. The conceptual architecture diagram is included in the gallery below.

### Persistence and compatibility

The calendar uses versioned JSON, with support for the previous schema. Writes use a temporary file followed by atomic replacement; validation, an 8 MiB JSON limit and preservation of unreadable data reduce the risk of accidental data loss. Preferences and calendar data are stored separately from the executable, and simultaneous instances using the same data are blocked.

### Image loading and resource management

Qt Network handles asynchronous HTTP(S) cover downloads. Raster validation, size and resolution limits, bounded redirects and timeouts control resource usage. Local covers are persistent data; remote covers are recoverable cache entries. Unreferenced images are cleaned up and the remote cache is limited to 100 MiB.

### Backup and recovery

ZIP imports validate schema, content, paths, duplicates and sizes before replacing the calendar. Imports do not merge calendars. When the existing calendar is readable and non-empty, a preventive backup must succeed before replacement. User preferences are excluded from calendar backups.

## Testing & release engineering

The v1.0.0 release passed 11 automated tests covering areas including persistence, legacy backup compatibility, cache limits, validation and packaging safeguards. The v1.0.1 patch corrected a visual defect in selected calendar-view buttons and was manually verified. A repeat run of the full test suite on v1.0.1 is not documented.

The build uses uv and PyInstaller to create a standalone Windows distribution. Packaging includes staging, third-party notices, checks against unintended development files or private data, a ZIP archive and a SHA-256 checksum. The private development repository remains separate from the public binary distribution repository.

## Download & limitations

[Download the latest Windows x64 release](https://github.com/AlexPallottini/Series-Calendar/releases/latest/download/Series-Calendar-Windows.zip) or browse the [release history](https://github.com/AlexPallottini/Series-Calendar/releases).

Extract the entire ZIP archive and launch `Series Calendar.exe`. No installer or Python installation is required. Updates are manual; the executable is unsigned and Windows may display a warning.

Release schedules are entered manually. The application does not provide automatic release lookup, episode tracking, accounts or cloud synchronization. Internet access is needed for remote covers and opening viewing links. Other operating systems have not been validated for the distributed package.

The screenshots show the real application with an empty calendar, rather than simulated series data.
