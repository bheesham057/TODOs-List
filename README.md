<div align="center">

# 🪐 Orbit

### Make room for what matters

**A lightweight, browser-based task manager** for planning your day, keeping an eye on upcoming work, and reflecting on what you have completed.

A responsive **Liquid Glass-inspired** interface with local browser storage. No account, backend, API key, build step, or package installation required.

<!-- Add your live demo badge here once deployed, for example:
[![Live Demo](https://img.shields.io/badge/Live_Demo-Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](YOUR_LIVE_DEMO_URL)
-->
[![Source Code](https://img.shields.io/badge/Source-GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/bheesham057/TODOs-List)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/Vanilla_JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Storage](https://img.shields.io/badge/Storage-localStorage-blue?style=flat-square)
![Dependencies](https://img.shields.io/badge/Dependencies-None-success?style=flat-square)

[Features](#key-features) |
[Views](#workspace-views) |
[Run locally](#installation-and-setup) |
[Backup](#backup-and-restore) |
[Developer](#developer)

</div>

---

> [!NOTE]
> **Privacy:** Orbit saves tasks in the browser you use. It does not sync them to another device or account.

## Table of Contents

- [Project Overview](#project-overview)
- [Screenshots](#screenshots)
- [Key Features](#key-features)
- [Workspace Views](#workspace-views)
- [Technology Stack](#technology-stack)
- [Project Architecture](#project-architecture)
- [Folder Structure](#folder-structure)
- [System Requirements](#system-requirements)
- [Installation and Setup](#installation-and-setup)
- [Environment Configuration](#environment-configuration)
- [Database and Data Storage](#database-and-data-storage)
- [How to Use Orbit](#how-to-use-orbit)
- [Backup and Restore](#backup-and-restore)
- [Responsive Behavior](#responsive-behavior)
- [Troubleshooting](#troubleshooting)
- [Limitations](#limitations)
- [Security and Privacy](#security-and-privacy)
- [Future Improvements](#future-improvements)
- [Developer](#developer)
- [Contributing](#contributing)
- [License](#license)

---

## Project Overview

| | |
| --- | --- |
| **App type** | Single-page application |
| **Built with** | HTML, CSS, and vanilla JavaScript |
| **Data** | Browser `localStorage`, with JSON export and import |
| **Views** | Overview, All Tasks, Today, Upcoming, Completed, Calendar, Categories, Insights, Developer, and Settings |
| **Dependencies** | No JavaScript packages. Google Fonts are requested by the page, with system fonts as fallbacks |

## Screenshots

> Screenshots are not included in the repository yet. Add them using the steps below.

1. Create a `screenshots/` folder and add your images.
2. Uncomment the image tags below.

<table>
  <tr>
    <td align="center"><b>Desktop Overview</b><br /><!-- <img src="screenshots/overview.png" alt="Orbit desktop overview" width="100%" /> --><i>Screenshot placeholder: <code>screenshots/overview.png</code></i></td>
    <td align="center"><b>Mobile View</b><br /><!-- <img src="screenshots/mobile.png" alt="Orbit mobile view" width="100%" /> --><i>Screenshot placeholder: <code>screenshots/mobile.png</code></i></td>
  </tr>
</table>

## Key Features

### Task management

| Feature | Details |
| --- | --- |
| ✏️ **Create and edit** | Title, optional description, due date, priority, category, and comma-separated tags |
| ✅ **Complete** | Mark tasks complete or move them back to active work |
| 📌 **Pin, duplicate, delete** | Pinned tasks stay ahead of unpinned ones. The most recent deletion can be undone from its notification for a short time |
| 🔍 **Search** | Search titles, descriptions, categories, and tags |
| 🎚️ **Filter and sort** | Filter by priority. Sort by due date, priority, recently added, or name |
| ⚠️ **Overdue alerts** | Overdue tasks are called out in task cards and in the dashboard summary |

### Personalization and convenience

| Feature | Details |
| --- | --- |
| 🌗 **Two themes** | Dark **Midnight glass** and light **Morning mist** |
| 🎯 **Focus mode** | Hides the sidebar and provides an exit control |
| 📱 **Responsive navigation** | Desktop sidebar and mobile menu |
| ⌨️ **Keyboard shortcuts** | See the table below |
| 🔔 **In-app notifications** | Including an undo action after deleting a task |
| ✨ **Polish** | Short first-load animation, reduced-motion CSS support, and a themed scrollbar |
| 🧪 **Sample data** | Six sample tasks are added on the first visit. They are saved locally and can be edited or deleted like any other task |

### Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| `N` | Open task creation |
| `Ctrl` / `⌘` + `K` | Focus search |
| `Esc` | Close a dialog or the mobile navigation |

## Workspace Views

| View | What it shows |
| --- | --- |
| **Overview** | Task totals, completed, due today, overdue, completion percentage, today's focus, upcoming tasks, and recent completed tasks |
| **All Tasks** | Active and completed tasks together, with priority filters and sorting |
| **Today** | Incomplete tasks whose due date is today |
| **Upcoming** | Incomplete tasks with a due date after today |
| **Completed** | Completed task history |
| **Calendar** | Month navigation, task markers, and incomplete tasks for a selected day |
| **Categories** | Category totals and completion counts. Add a category or open its task list |
| **Insights** | Completion totals and rate, overdue count, priority breakdown, category breakdown, and completions over the last seven days |
| **Developer** | Developer introduction and social profile links |
| **Settings** | Theme choice, backup import/export, clear-completed action, category creation, and keyboard shortcut reminders |

## Technology Stack

| Technology | Role |
| --- | --- |
| **HTML5** | Application shell, forms, navigation, and native `<dialog>` elements |
| **CSS3** | Glass surfaces, design tokens, themes, animations, and responsive layouts |
| **Vanilla JavaScript** | Renders the views, handles task interactions, and manages application state |
| **Browser APIs** | `localStorage`, `FileReader`, `Blob` and object URLs for JSON backup files, and `crypto.randomUUID()` where available |
| **Google Fonts** | DM Sans and Manrope. If unavailable, the CSS font stack falls back to system fonts |

There is no `package.json`, JavaScript framework, CSS framework, icon package, or application server. Interface icons are inline SVG generated by `app.js`.

## Project Architecture

```mermaid
flowchart LR
    subgraph Browser
        H["index.html<br/>shell, dialogs, loading screen"]
        J["app.js<br/>state, rendering, events"]
        C["style.css<br/>tokens, themes, responsive rules"]
        L[("localStorage<br/>orbit-productivity-v1")]
        H --- J
        H --- C
        J <--> L
    end
    J -- "Export" --> F["orbit-backup-YYYY-MM-DD.json"]
    F -- "Import (replaces tasks)" --> J
```

**Page structure.** `index.html` holds the shared shell: sidebar navigation, top bar and search field, the main content mount point, footer, task and category dialogs, the import input, a notifications region, and the loading screen. JavaScript fills the main content area for the selected view. The application does not load separate HTML pages.

**Application logic.** `app.js` is wrapped in a strict-mode IIFE. It keeps task data and user settings in one state object, keeps temporary view and filter state separately, and uses delegated click and change handlers for controls rendered into the page. A small inline SVG icon map supplies the navigation and action icons.

## Folder Structure

```text
TODOs-List/
├── index.html   # Static app shell, navigation, dialogs, and loading screen
├── app.js       # State, view rendering, events, task actions, and data backup
├── style.css    # Design system, component styles, themes, and responsive rules
└── README.md    # Project documentation
```

There are currently no asset, test, or configuration directories in the repository.

## System Requirements

| Requirement | Notes |
| --- | --- |
| **Modern browser** | Must support `localStorage`, JavaScript, and HTML dialogs |
| **Python 3** | Optional. Only needed for the local HTTP server below |
| **Git** | Only needed to clone the repository |

## Installation and Setup

**1. Clone the repository**

```bash
git clone https://github.com/bheesham057/TODOs-List.git
cd TODOs-List
```

**2. Start a simple static server from the project root**

```bash
python3 -m http.server 8000
```

**3. Open the app**

Go to [http://localhost:8000](http://localhost:8000) in your browser. Stop the server with `Ctrl+C`.

> [!TIP]
> You can also open `index.html` directly, but using a local HTTP server gives the app a consistent browser origin for local storage.

**No build or install command is needed.** There are no npm scripts or project dependencies.

## Environment Configuration

**None required.** There are no environment variables, API keys, or `.env` files.

## Database and Data Storage

There is no database. Orbit stores data in the browser.

On first load, Orbit creates sample tasks and the built-in categories **Personal**, **Work**, **Ideas**, and **Wellness**. Task and theme data are then saved under the `orbit-productivity-v1` key in `localStorage`.

Each task can contain:

```text
id, title, description, dueDate, priority, category, tags,
completed, pinned, createdAt, completedAt (when completed)
```

- Dates are date-only values. Tasks do not have time-of-day deadlines.
- "Today", "upcoming", and "overdue" are calculated from the browser's local date.
- If saved data cannot be read or written, the app logs the error and shows a notification where possible.

## How to Use Orbit

1. **Add a task.** Press `N`, or use the task creation control, and fill in the details.
2. **Plan your day.** Open **Today** to see what is due, and **Upcoming** for what is next.
3. **Organize.** Use categories, tags, priorities, and pinning to keep work in order.
4. **Find things.** Press `Ctrl` / `⌘` + `K` to search, or filter and sort any task list.
5. **Review.** Check **Calendar** for due dates, and **Insights** for completion trends.
6. **Customize.** In **Settings**, switch themes, add categories, or back up your data. Use focus mode to hide the sidebar.

## Backup and Restore

| Action | What happens |
| --- | --- |
| **Export backup** | Downloads `orbit-backup-YYYY-MM-DD.json` containing the app name, a version marker, the export timestamp, tasks, and categories |
| **Import backup** | Reads a JSON file with a `tasks` array. The imported task list **replaces** the current task list. Built-in, imported, and task-used categories are combined. The current theme is not imported |

> [!WARNING]
> Import is a restore and replace operation, not a merge. Back up your current data before restoring another file. Exported files are ordinary, unencrypted JSON.

## Responsive Behavior

`style.css` defines the color tokens and shared component styles for both themes. Layout rules adapt at **1100px**, **850px**, **650px**, and **390px**. At narrower widths the desktop sidebar becomes a slide-out mobile menu, and content grids stack or resize. Reduced-motion preferences shorten or disable transitions and animations.

## Troubleshooting

| Problem | Solution |
| --- | --- |
| Tasks disappeared | Data is stored per browser profile. Clearing site data or using private browsing can remove or limit saved tasks. Restore from a backup if you have one |
| Tasks do not appear on another device | Expected. There is no sync. Use export and import to move data |
| Port 8000 is already in use | Use another port, for example `python3 -m http.server 8080` |
| Fonts look different | The preferred fonts load from Google Fonts. Without network access, system fonts are used |
| Saving fails or shows an error notification | Check that your browser allows `localStorage` for the page, and check the browser console for details |
| Import did not behave as expected | The file needs a `tasks` array. Import replaces current tasks |

## Limitations

- Data is local to one browser profile and device. There is no account, cloud sync, collaboration, or server-side backup.
- The calendar is an overview of due dates, not a calendar-service integration. It shows incomplete tasks with dates.
- Orbit stores due dates but does not schedule reminders or send notifications outside the app.
- Categories can be added but not renamed or deleted in the current interface.
- The Insights chart is based on completion timestamps stored with tasks. It is not an external analytics service.
- Google Fonts require network access to load the preferred typefaces.
- No automated test suite or build pipeline is included.

## Security and Privacy

> [!IMPORTANT]
> Task content is stored as **plain text in browser `localStorage`**. It is not encrypted. Do not use Orbit for passwords, secrets, or other sensitive information.

- JavaScript running on the same origin can access that storage. Use a trusted browser and avoid running untrusted scripts alongside the app.
- A downloaded backup is also plain JSON. Protect or delete the file according to the sensitivity of its contents.
- Imported JSON is parsed and normalized in the browser, but backups are not authenticated or signed. Only restore files you trust.
- The app has no backend or analytics integration. The page does request font files from Google Fonts, and developer links open external social profiles in a new tab.

## Future Improvements

These are potential additions and are **not implemented**:

- [ ] Optional reminders
- [ ] Category rename and delete
- [ ] Recurring tasks
- [ ] Cross-device synchronization

## Developer

<div align="center">

### Bheesham Shastri

**@bheesham057**

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/bheesham057)
[![Facebook](https://img.shields.io/badge/Facebook-1877F2?style=for-the-badge&logo=facebook&logoColor=white)](https://www.facebook.com/bheesham057)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/bheesham057)
[![TikTok](https://img.shields.io/badge/TikTok-000000?style=for-the-badge&logo=tiktok&logoColor=white)](https://www.tiktok.com/@bheesham057)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@bheesham057)

</div>

## Contributing

Suggestions and improvements are welcome.

1. Fork the repository and create a branch: `git checkout -b feature/your-feature-name`
2. Run the app locally with `python3 -m http.server 8000` and test your changes in a browser, including mobile widths and both themes.
3. Keep the project dependency-free: no build step or package installation.
4. Commit and push: `git commit -m "Describe your change"` then `git push origin feature/your-feature-name`
5. Open a pull request describing what changed and why.

## License

This README does not declare a license. If the repository has no `LICENSE` file, no open-source reuse terms are specified, so contact the project owner before redistributing or reusing the code. To grant reuse rights, add a `LICENSE` file. [Choose a License](https://choosealicense.com/) can help.

---

<div align="center">

Made by [Bheesham Shastri](https://github.com/bheesham057)

</div>