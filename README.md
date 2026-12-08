# Activity Feed UI Upgrade — Runnable Project

Recreation of the uploaded **ACTIVITY FEED UI UPGRADE** video using HTML, CSS and JavaScript.

## Video UI reproduced

### Basic Activity Feed
Three compact activity rows:
- John Doe — created a new project — 2 minutes ago
- Sarah Miller — updated the document — 15 minutes ago
- Robert Williams — commented on a task — 1 hour ago

Each row has an initials avatar, timestamp and three-dot options menu.

### Premium Activity Feed
- White rounded card titled Premium Activity Feed.
- Teal filter/settings button.
- Vertical teal timeline with plus, edit and comment markers.
- Activity cards with avatar-style initials, names, action text and timestamps.
- Teal badges: New, Update, Comment.
- Filter dropdown with All, New, Updates and Comments.
- Selecting a filter shows matching timeline items.
- Comment button and status feedback.

The small code windows in the video show a premium activity-feed section, filter menu, timeline, and CSS for the premium card and timeline line.

## Readable code fragments from the video

Visible CSS fragment:

```css
.activity-feed.premium {
  border: 1px solid #e5f2f0;
  box-shadow: 0 18px 45px rgba(52, 144, 139, .08);
}

.timeline {
  position: relative;
}
```

The video code is displayed at a small resolution. The visible names, activity labels, HTML structure hints and CSS values are reproduced above. The remaining source is reconstructed to provide the demonstrated UI and working filter/menu interactions; it is not a byte-for-byte extraction of the creator's full original code.

## Run locally

No dependencies or build step required. Extract the ZIP and open `index.html` in a modern browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Project structure

```text
activity-feed-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```
