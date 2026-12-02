# SpendWise — student money planner

SpendWise is a static, browser-only academic demonstration of a personal money planner for students. It turns everyday expenses into a readable monthly picture and gives a student a place to experiment with budgets and savings targets. It is a learning project, not a bank, financial institution, financial advice service, or substitute for a real ledger.

## Problem and objectives

Students often have many small costs—food, travel, books, bills—and no simple way to see how those costs add up. SpendWise demonstrates how a focused interface can help someone:

- record and find expenses,
- compare recorded spending with a flexible monthly plan,
- describe savings intentions as goals,
- reflect on totals and patterns, and
- understand how a multi-page static site shares data in one browser.

The initial sample figures are for a classroom demonstration. INR is the fixed display currency. Sample income is ₹18,000 per month, with six dated expenses in the current calendar month: College lunch ₹120, Bus fare ₹40, Programming book ₹450, Movie ticket ₹250, Notebook and stationery ₹180, and Mobile recharge ₹299.

## Technologies

- HTML5 for each page’s meaning, forms, tables, navigation and native dialog elements.
- CSS3 for the responsive layout, dark-by-default theme, light theme, focus states, motion and reduced-motion support.
- Vanilla JavaScript for local data, calculations, validation, page interactions and exports.
- Chart.js 4 from its official jsDelivr CDN for the charts. When the CDN is unavailable, explanatory fallback messages appear and the numeric data remains available.
- Vite is used only as the Replit preview and static multi-page build server. There is no application framework, API server, database, authentication or paid API.

## The six pages

1. **Overview (`index.html`)** — monthly income, spending, remaining balance, savings-goal progress, monthly trend and category charts, recent expenses, budget progress, a goal preview and a practical tip.
2. **Expenses (`expenses.html`)** — add, edit and confirmed deletion; search; category and month filters; sort by date or amount; filtered count and total.
3. **Budget (`budget.html`)** — month selection, total and category awareness budgets, progress, warning states and editable budget values.
4. **Savings (`savings.html`)** — create, edit, delete and add progress to goals, with remaining amount and completion feedback.
5. **Analytics (`analytics.html`)** — month-specific totals, leading category, average daily expense, transaction count, category visualization, monthly trend and sample-income comparison.
6. **Settings (`profile.html`)** — display name, preferred monthly budget, light/dark appearance, CSV and JSON export, validated JSON import, sample restore and local data clearing.

## Features and data assumptions

- Sample data is initialized once in browser storage, using dates in the current month. A cleared-state marker lets the user actually clear data without silently reinitializing samples. Restore samples is always available.
- All pages use the same localStorage record and calculation helpers in `js/app.js`. Transactions have unique IDs, numeric amounts and an ISO date (`YYYY-MM-DD`).
- Expense categories are Food, Travel, Education, Shopping, Entertainment, Bills, Health and Other. Expense amounts must be greater than zero.
- The selected calendar month defines monthly spending totals. Expense totals are the sum of matching transaction amounts.
- Remaining balance is sample monthly income less expenses dated in that month. The supplied monthly income is a fixed demo figure; this project does not record or verify actual income.
- A budget is an awareness guide. It does not stop a transaction or move money. Total and category budgets can be different; category caps do not have to add up to the total.
- Savings progress is the sum of the current amounts entered for goals. Goal amounts express personal intentions only. They do not represent bank-held funds or actual deposits. Contributions are limited to the goal target.
- The analytics daily average divides the selected month’s saved expense total by the number of elapsed calendar days (the current day for this month, all days for a completed month).
- Historical months with no entries are visualized as zero *recorded* spending. This is not a claim that no money was spent.
- JSON imports are checked before replacing data. The browser asks for confirmation before replacement. CSV export contains expense rows and JSON export includes the planner data and profile settings.
- Keyboard focus is visible; native dialogs can be closed with Escape; mobile navigation closes on Escape or after following a page link. The decorative header mark is expressly not a notification service.

## Folder structure

```text
artifacts/spendwise/
├── index.html               # Dashboard
├── expenses.html            # Expense list and editor
├── budget.html              # Monthly and category plans
├── savings.html             # Goal tracker
├── analytics.html           # Charts and insights
├── profile.html             # Preferences and local data tools
├── css/
│   └── style.css            # Shared visual system and responsive styles
├── js/
│   ├── app.js               # Shared storage, calculations, navigation and toast
│   ├── dashboard.js         # Dashboard-only behavior
│   ├── expenses.js          # Expense page behavior
│   ├── budget.js             # Budget page behavior
│   ├── savings.js            # Goal page behavior
│   ├── analytics.js          # Analytics and chart behavior
│   └── profile.js            # Preferences and import/export behavior
├── assets/
│   └── README.txt           # Notes about visual and chart assets
├── vite.config.ts           # Vite/Replit setup and six HTML build entries
└── README.md                # This guide
```

## Run in Replit

Open the project in Replit and use the existing managed **Run** workflow. Vite listens on the required `PORT` and uses the supplied `BASE_PATH`; the Replit configuration should continue to provide both values. Do not open `index.html` through a file URL when using the preview, because local browser restrictions can affect storage and the CDN. To create a static build, run the project’s existing `npm run build` command in its configured environment. Vite builds all six HTML entry points into `dist/public`.

The same files can be served from any static web server that supports HTML, CSS and JavaScript. The HTML page links, stylesheet links and script links are relative to the project root, so navigation remains within the static site.

## Browser storage and limitations

The planner stores its entries in this browser’s `localStorage`; data is not sent to a server and does not synchronize between browsers, devices or browser profiles. Clearing site data, using private browsing, changing browsers, or removing local storage can remove entries. Export a JSON copy if you want to keep a classroom demo snapshot.

This static project has no user accounts, cloud backup, bank connections, credential collection, server-side validation, encryption system, multi-user sharing, live exchange rates, push notifications, payment features or production financial security review. Do not enter passwords, card details, bank credentials, or sensitive personal information. Client-side validation and browser storage are suitable for a demonstration, not for protecting financial records.

## What HTML, CSS and JavaScript do here

- **HTML** gives each screen its semantic structure: headings, landmarks, labels, forms, tables, buttons and dialogs.
- **CSS** controls color, spacing, responsive behavior, contrast, hover/focus treatment and reduced motion.
- **JavaScript** reads and validates input, updates the page (DOM manipulation), calculates totals, draws charts and persists changes in localStorage.

## Future ideas

Possible extensions for a future project include recurring expense templates, optional user-defined categories, accessible print views, downloadable monthly reports, a richer offline experience, and a carefully designed server-backed sync mode. Those additions would need explicit privacy and security decisions and are outside this static academic demonstration.

## Viva practice: beginner questions and answers

1. **What is HTML?**  
   HTML is the markup language that describes a web page’s structure and meaning. SpendWise uses semantic headings, forms, buttons, tables and page landmarks.

2. **What is CSS?**  
   CSS controls how HTML looks and adapts to different screen sizes. Here it defines the colors, card layout, mobile menu presentation, focus rings and reduced-motion behavior.

3. **What is JavaScript?**  
   JavaScript adds behavior to a web page. SpendWise uses it to validate form input, update records, compute totals, filter lists and update charts.

4. **What is localStorage?**  
   localStorage is a browser key/value store that keeps strings on the current browser profile across visits. SpendWise converts its planner object to JSON text before saving it.

5. **What is the difference between frontend and backend?**  
   The frontend is the part a person uses in their browser. A backend runs on a server and can coordinate shared data, accounts and validation. This project is frontend-only and has no backend.

6. **How is an expense total calculated?**  
   The app filters transaction records to the selected month, then adds their numeric `amount` values. The dashboard compares that total with the configured sample monthly income.

7. **What is responsive design?**  
   Responsive design adapts a layout to the available screen size. SpendWise changes multi-column sections to a single column on narrow screens and uses a collapsible navigation menu.

8. **What is DOM manipulation?**  
   The DOM is the browser’s object representation of the HTML page. JavaScript DOM manipulation updates text, rows, progress bars and chart canvases without needing a frontend framework.

9. **What is Chart.js used for?**  
   Chart.js turns arrays of labels and numeric values into visual charts. It is loaded from its official CDN; the app explains when charts cannot load and still displays non-chart figures.

10. **Where does the application save its data?**  
    It stores one JSON planner record and a separate profile preference record in localStorage. The records belong to the browser, not to a central account.

11. **Why can’t I see the same data on another device?**  
    There is no server or synchronization service. Each browser profile has its own localStorage, so exports can be used to move a demo snapshot manually.

12. **Are budgets limits that block spending?**  
    No. They are editable awareness values used to compare planned amounts with recorded expenses. The app never prevents a purchase.

13. **Does savings progress mean money is in an account?**  
    No. It is the sum of the amounts a user has entered against personal goals. It is an intention tracker, not a bank balance or deposit record.

14. **What are the main limitations of this project?**  
    It has no authentication, cloud sync, server-side storage, bank connection or production-grade financial security. Browser data may be cleared, so sensitive information should never be entered.

15. **Why validate an import file?**  
    A JSON file can be malformed or contain unusable values. The app checks its structure and numeric fields before asking the user to confirm replacement of existing local data.
