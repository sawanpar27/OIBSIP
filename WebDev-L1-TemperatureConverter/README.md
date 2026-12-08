# Temperature Converter Website

This is Task 3 of Level 1 in the AICTE Oasis Infobyte Web Development Internship. It is an interactive web app that converts a temperature input between Celsius, Fahrenheit, and Kelvin with input validation and absolute zero checks.

## Folder Structure

```text
WebDev-L1-TemperatureConverter/
├── index.html
├── style.css
└── script.js
```

## Tech Used

- **HTML5:** Form layout, radio unit selector, and result display structure
- **CSS3:** Dark slate theme using CSS variables, Flexbox, Grid, and mobile media query at 600px
- **Vanilla JavaScript:** Input validation, conversion formulas, number formatting, and DOM updates

## Features

- **Header and Footer:** Minimal PS. branding linking back to the portfolio, along with the Level 1 Task 3 badge
- **Temperature Input:** Text input supporting integer, decimal, and negative numbers with an inline error area directly below
- **Unit Selector:** Radio buttons for Celsius, Fahrenheit, and Kelvin with Celsius selected by default
- **Form Actions:** Convert button (also triggered by pressing Enter) and Reset button
- **Simultaneous Results:** Three result boxes showing Celsius, Fahrenheit, and Kelvin values at the same time
- **Thermal Status Badge:** Displays Freezing, Mild, Warm, or Hot with matching accent colors based on the Celsius value
- **Formula Display:** Shows the exact conversion formula used underneath the result boxes

## How It Works

1. **User Input:** The user types a number in the temperature input, picks an input unit (C, F, or K), and clicks Convert or presses Enter.
2. **Validation Check:** On submit, validateInput trims the input and checks three rules in order: empty string check, numeric check using Number(), isNaN(), and isFinite(), and absolute zero limits (-273.15 C, -459.67 F, or 0 K).
3. **Error Handling:** If any check fails, showError displays the specific error message below the input and resetResults resets the output boxes back to default placeholders.
4. **Conversion and Formatting:** If valid, convertTemperature calculates all three scales, formats each result to at most 2 decimal places without trailing zeros or negative zero via formatNumber, updates the three result boxes, sets the thermal status badge, and prints the formula line.
5. **Auto Clear and Reset:** Typing a new character clears the error message immediately, and clicking Reset clears the input, restores Celsius as the default unit, clears errors, and resets all results.

## How to Run

Open index.html directly in any web browser. No server or dependencies are required.

## Internship Details

- **Program:** AICTE Oasis Infobyte Internship
- **Level and Task:** Level 1 - Task 3 (Temperature Converter Website)
- **Author:** Parsoya Sawan J.
