# SimpleCalculator

**SimpleCalculator** is a lightweight, web‑based calculator that performs basic arithmetic operations. It runs entirely in the browser using plain HTML, CSS, and JavaScript—no build tools or server‑side components are required.

---

## Tech Stack
- **HTML** – Structure of the calculator UI.
- **CSS** – Styling and responsive layout.
- **JavaScript** – Core logic, event handling, and the `Calculator` class implementation.

---

## Setup Instructions
1. **Clone the repository**
   ```bash
   git clone <repository‑url>
   cd <repository‑directory>
   ```
2. **Open the application**
   - Locate `index.html` in the project root.
   - Double‑click the file or open it with your preferred browser (Chrome, Firefox, Edge, Safari, etc.).
   - No additional build steps, package managers, or server configuration are needed.

---

## Usage Guide
### UI Layout
- **Display** – Shows the current input and results.
- **Buttons** – Arranged in a grid:
  - Digits `0‑9`
  - Decimal point `.`
  - Operators `+`, `-`, `*`, `/`
  - Clear `C`
  - Equals `=` (also triggered by **Enter**)

### Button Functions
| Button | Action |
|--------|--------|
| `0‑9`   | Append the digit to the current number.
| `.`     | Add a decimal point (if not already present).
| `+ - * /` | Set the pending arithmetic operation.
| `=` or **Enter** | Compute the result of the pending operation.
| `C` or **Esc** | Reset the calculator to its initial state.

### Keyboard Shortcuts
- **Digits** `0`‑`9` – Same as clicking the corresponding button.
- **Operators** `+`, `-`, `*`, `/` – Choose the operation.
- **Enter** or `=` – Evaluate the expression.
- **Esc** – Clear the current entry.

### Error Handling
- Division by **zero** displays `Error` and disables further input until the user clears the calculator.
- Invalid sequences (e.g., multiple decimal points) are ignored, keeping the display unchanged.

---

## Development Notes
### File Structure
```
SimpleCalculator/
├─ index.html      # Markup – UI layout and button definitions
├─ styles.css      # Styling – grid layout, colors, responsive design
├─ script.js       # Logic – Calculator class, event listeners
└─ README.md       # Documentation (this file)
```

### Editing the Code
- **HTML** – Modify `index.html` to change the UI structure, add new buttons, or adjust attributes.
- **CSS** – Update `styles.css` for visual tweaks, theming, or responsive behavior.
- **JavaScript** – The core resides in `script.js`:
  - The `Calculator` class encapsulates state (`currentValue`, `previousValue`, `operator`).
  - Public methods: `appendNumber()`, `chooseOperator()`, `compute()`, `clear()`, `updateDisplay()`.
  - Event listeners bind button clicks and keyboard events to these methods.

---

## Contribution Guidelines
1. **Fork** the repository.
2. **Create a feature branch**:
   ```bash
   git checkout -b feature/<description>
   ```
3. Make your changes (HTML, CSS, or JS).
4. (Optional) Run linting/formatting tools if you have them configured.
5. **Commit** and **push** your branch.
6. Open a **Pull Request** describing the changes and why they are needed.

> **Note:** Since the project has no build step, simply ensure the UI works correctly in a browser before submitting a PR.

---

## License
[Insert License Here]
