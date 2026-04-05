[English](README.en.md) | [Українська](README.ua.md) | [Русский](README.md)


# OSINT Stividor | by Pulse

OSINT Stividor is a local application for gathering and analyzing information. It includes a chronological record log and lets you work with text, files, and links. It also provides notes, tasks, relationship analysis tools and graph building, as well as profiles for people and companies.

## 🎯 Key Features

- local projects with files organized into directories and an SQLite database
- record log with text, links, files, and notes
- tags and highlighting of important records
- per-record tasks and project-wide tasks
- relationships between records and relationship graph building
- people and company profiles (including a shared overview of all created profiles)
- interactive project search
- multilingual interface: RU / UA / EN

## 🗂️ Project Management Screen
<p align="center">
  <img src="docs/interface.png" alt="OSINT Stividor interface" width="800" style="max-width:100%;">
</p>

**On the start screen, you can:**

- create a new project
- specify a separate folder for project storage
- open an existing project
- view recent projects
- remove a project from the list only or delete it completely

All created projects are stored locally in the directory you specify (by default, this is the `projects` folder inside the application directory). A project can be removed from the list or deleted completely. Removing it from the list does not fully delete the project files — a project removed from the list can be added again. Full deletion removes the project from the list and permanently deletes all of its files.

## 📝 Main Records

<p align="center">
  <img src="docs/basic-records.png" alt="Project log" width="800" style="max-width:100%;">
</p>

**The project log is the main working mode. Here you can:**

- add text, links, and files
- edit and delete records
- use tags and highlight important records
- add notes to each record
- use quick buttons to open tasks, profiles, and relationships
- perform interactive project search

All added information is stored sequentially in the records table. Each record receives its own number, along with the date and time it was added. If the text inserted into the input area contains a link, it is automatically saved to the links section. Next to each link, a copy-to-clipboard button and a web archive button will appear (clicking it opens a new Wayback Machine tab).

Any saved record can contain text, links, and files at the same time. Or just one of them. One save = one record, regardless of its content.

You can create tags and assign them to records. A tag can have a color, and then the record with that tag will be highlighted in that color. All created tags appear in the filter area — clicking one will show only the records marked with that tag.

Each record can have a note, tasks related specifically to that record, and a filled-out profile for a person or a company. All added tasks and profiles can also be viewed separately in their respective interfaces. Each record can also be linked to other records via the "Relationships" button, and all added relationships will be visualized on the graph.

### 🖼️ Image Editor
<p align="center">
  <img src="docs/image-editor.png" alt="Image editor" width="800" style="max-width:100%;">
</p>

When images are added to a record, their thumbnails appear beneath it. Clicking the "Open" button under the image opens the project folder where images are stored. Clicking the thumbnail itself opens the editor, where you can:
- crop, zoom, and rotate the image
- draw lines, arrows, and circles after selecting color and line thickness
- view metadata of the current file
- save the edited image as a new record or apply the changes to the current one

### 🎬 Video Player
<p align="center">
  <img src="docs/video-player.png" alt="Video player" width="800" style="max-width:100%;">
</p>

When videos are added to a record, their thumbnails appear beneath it. Clicking the "Open" button under the video opens the project folder where video files are stored. Clicking the thumbnail itself opens the player, where you can:
- watch the video in accelerated or slowed-down mode, as well as frame by frame
- view metadata of the current file
- capture frame screenshots. Screenshots are saved to the project as separate records, and the player shows the timestamp of each captured frame with a quick jump option

## 📆 Task List

<p align="center">
  <img src="docs/task-list.png" alt="Task list" width="800" style="max-width:100%;">
</p>

**A separate mode for working with all project tasks:**

- lists all tasks added to records
- project tasks — shared across the whole project and not tied to any specific record
- task counters, including separate counts for important, completed, and remaining tasks
- every task can be marked as important
- task completion status

## 🔗 Relationship Graph

<p align="center">
  <img src="docs/graph.png" alt="Relationship graph" width="800" style="max-width:100%;">
</p>

**A visual mode for analyzing relationships between records:**

- directed and bidirectional relationships
- manual node dragging
- zoom
- graph screenshots are added to the project log
- expanded graph view

Clicking the "Relationships" button on an individual record opens the relationship assignment menu, where all table records are listed and you can mark which ones are related to the current record. On the graph, an arrow is drawn from the current record to the selected one, and the relationship may also be mutual (a bidirectional arrow). On the graph itself, you can view records and their attachments, as well as edit them, their tasks, tags, notes, and the relationships themselves.

Each graph node can be given a separate title that is displayed only on the graph. Nodes can also be moved manually. If a record has a colored tag, the corresponding node on the graph takes that tag color. If a record is marked as important, it is highlighted in red on the graph. Clicking a node highlights the arrows of all its relationships.

## 📑 Profile Overview

<p align="center">
  <img src="docs/profile.png" alt="Profile overview" width="800" style="max-width:100%;">
</p>

**A separate mode for viewing and editing people and company profiles:**

- lists all profiles added to records
- lets you create project-only profiles not tied to a record — they are shown only here
- lets you add custom fields to each profile
- copy-to-clipboard button — only filled fields are copied
- each profile can be marked as important (it will be highlighted in red)

## 🔎 Search
<p align="center">
  <img src="docs/search.png" alt="Search" width="800" style="max-width:100%;">
</p>

- search works interactively — results appear as you type
- the `*` symbol stands for any number of any characters
- search is case-insensitive
- only table records are shown in the results; if the query is found in project profiles or project tasks, a notification is displayed

## 🗑️ Trash

View deleted records:

- restore
- permanently delete individual records
- completely empty the trash

## ℹ️ Project Structure

Each project uses the following directory structure:

```text
<Project Name>/
  stividor.db
  files/
    documents/
    images/
    videos/
    other/
  trash/
```

## ⚙️ Running Links Overseer

### 1. Requirements

- **Go 1.25 or higher**
- Any OS: **Windows**, **macOS**, **Linux**  
  (everything works the same way, cross-platform)

Check your Go version:
```bash
go version
```
If Go is not installed, download it from [https://go.dev/dl/](https://go.dev/dl/).

### 2. Clone the Repository

```bash
git clone https://github.com/okpulse/osint-stividor.git
cd osint-stividor
```

### 3. Install Dependencies and Run
💡 On first launch, your antivirus may warn you (*if it does not — your antivirus is bad*) about a "suspicious file."  
This is a normal reaction to newly built executables without a digital signature. Simply let the antivirus scan the file, and it will mark it as safe.

```bash
go mod tidy
go run ./cmd/server
```

On first launch, all required packages will be downloaded. Then the browser will open and the application will start. If it does not open automatically, open your browser manually and go to:

```text
http://127.0.0.1:8765
```

## 🔧 Build a Binary (Optional)

To build a standalone executable for your system:

### Windows 
![Windows](https://img.shields.io/badge/Windows-10/11-blue?logo=windows&logoColor=white)

```bash
git clone https://github.com/okpulse/osint-stividor.git
cd osint-stividor
go mod tidy
go build -o osint-stividor.exe ./cmd/server
```

### macOS / Linux
![macOS](https://img.shields.io/badge/macOS-12%2B-informational?logo=apple&logoColor=white) ![Linux](https://img.shields.io/badge/Linux-Any-success?logo=linux&logoColor=white) 

```bash
git clone https://github.com/okpulse/osint-stividor.git
cd osint-stividor
go mod tidy
go build -o osint-stividor ./cmd/server
```

After building, the file can be launched directly without Go:
```bash
./links-overseer
```

## 💼 About the Author
If you are interested in OSINT, I recommend visiting my resources:

[![Site](https://img.shields.io/badge/Site-hacker--basement.com-1E90FF?style=flat-square&logo=firefox-browser)](https://hacker-basement.com/) [![YouTube](https://img.shields.io/badge/YouTube-@pulse__os-FF0000?style=flat-square&logo=youtube)](https://www.youtube.com/@pulse_os) [![Telegram](https://img.shields.io/badge/Telegram-@Pulsechanel-26A5E4?style=flat-square&logo=telegram)](https://t.me/Pulsechanel)

## ❤️ Support the Project

If you find this project useful and would like to support its дальнейшее development, you can contribute financially:

- [💎 Patreon](https://www.patreon.com/pulsepagemy)
- [⭐ Become a sponsor on YouTube](https://www.youtube.com/channel/UCojEUrPvEvkUXEU3QWwhCwg/join)
- [💰 Monobank Jar](https://send.monobank.ua/jar/U32Yc8ML3) 
- 💲 USDT (TRC20): `TJ8pim1cBjGnypABnn27iq3FY9EVo16D7k`  

---
**License:** GNU AGPL v3.0

*Copyright (c) 2026 Pulse*
