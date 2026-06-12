# 🍴 Forkly – Recipe Finder Dashboard

> Internship Project | Intern ID: **CITS1125**

A responsive Recipe Finder Dashboard built with vanilla HTML, CSS and JavaScript as part of a Frontend Web Development internship.

---

## 🌐 Live Demo

[Click here to view the live project](https://yourusername.github.io/recipe-finder/)

> Replace `yourusername` with your actual GitHub username after deploying.

---

## 📸 Features

- 🔍 **Search** recipes by name or ingredient
- 🗂️ **Category filter** — All, Breakfast, Lunch, Dinner, Dessert, Snacks
- 🥗 **Diet filters** — Vegan, Vegetarian, Gluten-Free, High Protein
- ⏱️ **Time slider** — filter recipes by maximum cook time
- ⭐ **Sort** by Featured, Quickest, Top Rated or Lowest Calories
- 📋 **Recipe modal** — full ingredients list + step-by-step instructions
- 🎯 **12 built-in recipes** with emoji thumbnails, ratings and calorie info
- 📱 **Fully responsive** — works on mobile, tablet and desktop

---

## 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| HTML5 | Page structure & semantics |
| CSS3 | Styling, animations, responsive layout |
| JavaScript (ES6) | Filtering, sorting, modal, dynamic rendering |
| Google Fonts | Playfair Display + Inter typefaces |

No frameworks. No libraries. No build tools — pure vanilla web technologies.

---

## 📁 Project Structure

```
recipe-finder/
├── index.html    # Main HTML structure
├── style.css     # All styling and animations
├── script.js     # Recipe data, filters, modal logic
└── README.md     # Project documentation
```

---

## 🚀 How to Run Locally

1. Clone or download this repository
2. Open the `recipe-finder/` folder
3. Double-click `index.html`
4. Opens directly in any browser — no server needed!

```bash
# Or via terminal
cd recipe-finder
open index.html        # macOS
start index.html       # Windows
```

---

## 🎓 Internship Details

| Field | Details |
|---|---|
| Intern ID | CITS1125 |
| Domain | Frontend Web Development |
| Project No. | 2 of 4 |
| Project Title | Recipe Finder Dashboard |

---

## 📌 How It Works

1. All 12 recipes are stored as a JavaScript array in `script.js`
2. On every filter/search change, the array is filtered and re-rendered into the grid
3. Clicking a recipe card opens a modal with full details
4. The sidebar filters (category, diet, time) stack together — all active filters apply at once
5. The "Clear filters" button resets everything back to default

---

## 🙌 Acknowledgements

- Fonts via [Google Fonts](https://fonts.google.com)
- Built as part of a Frontend Web Development internship program
