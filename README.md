feedback/
 ├─ .env
 │   → Stores environment variables (api). APIENDPOINT=..........
 │   → This file is ignored in .gitignore.

 ├─ server.js
 │   → Main backend server built with Express.
 │   → Handles routes for:
 │        - Submitting feedback (/feedback)
 │        - Fetching all feedbacks (/api/feedbacks)
 │        - Marking feedback as read (/api/feedbacks/read)
 │        - Deleting feedback (/api/feedbacks/delete)
 │   → Connects to Redis for storing/retrieving feedbacks.
 │   → Serves static frontend files from /public.

 ├─ .gitignore
 │   → Defines which files/folders Git should ignore.
 │   → Prevents node_modules and .env from being committed.

 ├─ structure.txt
 │   → This documentation file, explaining project structure.

 ├─ public/
 │   ├─ index.html
 │   │    → Frontend page for users to submit feedback.
 │   │    → Uses loadHead.js to inject <head> content (favicon, css, title).
 │   │    → Uses loadHeader.js to inject header (logo + name).
 │   │
 │   ├─ admin.html
 │   │    → Admin dashboard interface.
 │   │    → Uses loadHead.js to inject <head> content (favicon, css, title).
 │   │    → Uses loadHeader.js to inject header (logo + name + " - Feedbacks").
 │   │    → Displays all feedbacks in a table with status/actions.
 │   │
 │   ├─ head.html
 │   │    → Contains common <head> elements:
 │   │         - <link rel="stylesheet" href="style.css">
 │   │         - <link rel="icon" type="image/png" href="logo.png">
 │   │    → Loaded dynamically by loadHead.js.
 │   │
 │   ├─ header.html
 │   │    → Contains common page header:
 │   │         - logo
 │   │         - custom text
 │   │    → Extra text can be appended (e.g., " - Feedbacks") via loadHeader.js.
 │   │
 │   ├─ loadHead.js
 │   │    → Fetches and injects head.html into <head>.
 │   │    → Dynamically sets the <title> per page.
 │   │
 │   ├─ loadHeader.js
 │   │    → Fetches and injects header.html into <body>.
 │   │    → Allows custom text to be appended to the title.
 │   │
 │   ├─ script.js
 │   │    → Handles form submission from index.html.
 │   │    → Sends feedback data to backend (/feedback).
 │   │
 │   ├─ admin.js
 │   │    → Handles fetching feedbacks from backend (/api/feedbacks).
 │   │    → Provides functions to:
 │   │         - Mark feedback as read
 │   │         - Delete feedback (with confirmation modal)
 │   │
 │   ├─ style.css
 │   │    → Shared styling for both user form and admin dashboard.
 │   │    → Includes styling for header, table, forms, modals, etc.
 │   │
 │   └─ logo.png
 │        → logo displayed in header and favicon.
 │
 └─ package.json / package-lock.json (created after npm init & npm install)
     → Define project dependencies 
