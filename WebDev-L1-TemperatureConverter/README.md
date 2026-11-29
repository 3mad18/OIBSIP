# Temperature Converter

Oasis Infobyte SIP, Web Development and Designing, Level 1, Task 3.

Converts a temperature between Celsius, Fahrenheit and Kelvin using plain HTML, CSS and vanilla JavaScript.

## Features
- Input field with validation: non-numeric input shows an error message
- "From" unit selector (Celsius, Fahrenheit, Kelvin)
- Convert button; the result panel shows all three units at once, with the input unit highlighted
- Absolute zero handling: anything below -273.15 °C (-459.67 °F, 0 K) shows a friendly message instead of a result
- Accepts decimals, negatives and a comma as the decimal mark
- Centred, responsive card

## Formulas
- C to F: C x 9/5 + 32
- F to C: (F - 32) x 5/9
- C to K: C + 273.15

## Run
Open `index.html` in a browser.

## Screenshots
In `screenshots/`: desktop and mobile views, a result, the invalid input message and the absolute zero message.
