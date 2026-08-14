# Temperature Converter

A responsive, interactive web tool that converts temperature values between Celsius, Fahrenheit, and Kelvin in real time.

## Features

- **Numeric input validation** — rejects non-numeric input with a clear error message
- **Unit selection** — choose the input unit (Celsius / Fahrenheit / Kelvin) from a dropdown
- **Flexible output** — convert to a single selected unit or view all units at once
- **Convert button** — triggers the calculation (also supports Enter key)
- **Result display** — shows converted values with correct unit labels
- **Absolute zero handling** — displays a user-friendly error for temperatures below absolute zero
- **Clean, centered UI** — glass-morphism card design with a dark gradient theme
- **Responsive layout** — works on both desktop and mobile

## Tech Stack

- **HTML5** — semantic markup and structure
- **CSS3** — Flexbox/Grid layouts, CSS variables, backdrop-filter effects, responsive design
- **Vanilla JavaScript** — DOM manipulation, conversion formulas, input validation

## File Structure

```
.
├── index.html      # HTML markup
├── style.css        # Stylesheet (responsive)
└── script.js        # Conversion logic and validation
```

## How to Run

1. Clone or download this repository.
2. Open `index.html` in any modern browser (Chrome, Firefox, Edge, Safari).
3. Enter a temperature value, select the input and output units, and click **Convert**.

## Conversion Formulas

| From → To | Formula |
|-----------|---------|
| Celsius to Fahrenheit | `(°C × 9/5) + 32` |
| Fahrenheit to Celsius | `(°F − 32) × 5/9` |
| Celsius to Kelvin | `°C + 273.15` |
| Kelvin to Celsius | `K − 273.15` |

All conversions go through Celsius as the pivot point for consistency.

## Edge Cases

- **Non-numeric input** → error message displayed
- **Empty input** → error message displayed
- **Temperature below absolute zero**:
  - Kelvin: 0 K
  - Celsius: −273.15 °C
  - Fahrenheit: −459.67 °F
