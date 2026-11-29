# Quotable - https://chandruu09.github.io/quote-Web/

A simple quote website built with only HTML, CSS, and JavaScript. No frameworks, no backend, no build step.

## Features

- Random quote with a **New quote** button
- Filter quotes by category: Motivation, Success, Life, Wisdom, Tech
- Search by keyword or author
- Copy a quote to the clipboard
- Share a quote on X (Twitter)
- Save favorite quotes (stored in the browser with `localStorage`)
- Responsive layout for desktop and mobile
- Keyboard accessible, with visible focus styles and reduced-motion support

## Tech Stack

| Part | Technology |
|------|------------|
| Structure | HTML5 |
| Styling | CSS3 (variables, flexbox, grid) |
| Logic | Vanilla JavaScript (ES6) |
| Storage | Browser `localStorage` |
| Fonts | Google Fonts (Fraunces, DM Sans) |

## Project Structure

```
quote-website/
├── index.html   # Page structure
├── style.css    # Styles and layout
├── script.js    # Quotes data and app logic
└── README.md
```

## Getting Started

1. Download or clone the project:
   ```bash
   git clone https://github.com/<your-username>/<your-repo-name>.git
   cd <your-repo-name>
   ```
2. Open `index.html` in any modern browser. No installation is needed.

Optionally, run a local server:

```bash
npx serve .
```

## How It Works

- All quotes live in the `quotes` array at the top of `script.js`.
- The app keeps its state (selected category, search text, favorites, current quote) in one `state` object, and re-renders the quote and list whenever it changes.
- Favorites are saved in `localStorage` under the key `favQuotes`, so they remain after you close the browser.

## Customization

**Add a quote:** add an object to the `quotes` array in `script.js`.

```js
{ text: "Your quote here.", author: "Author Name", category: "Life" }
```

A new category appears automatically as a filter button.

**Change colors:** edit the variables in `:root` at the top of `style.css`.

```css
:root {
  --ink: #1b2a41;
  --accent: #2f5bea;
  --mark: #f6e05e;
}
```

## Future Improvements

- Quote of the Day that stays the same for 24 hours
- Dark mode toggle
- Add your own quotes through a form
- Load quotes from a public API or a JSON file
- Spring Boot or Node backend with a database for user accounts

## Author

**Chandra Shekhar Malik**
GitHub: [chandruu09](https://github.com/chandruu09)

## License

This project is open source and free to use for learning and personal projects.
