document.addEventListener('DOMContentLoaded', () => {
    const tempInput = document.getElementById('temp-input');
    const fromUnit = document.getElementById('from-unit');
    const toUnit = document.getElementById('to-unit');
    const convertBtn = document.getElementById('convert-btn');
    const resultArea = document.getElementById('result-area');
    const errorMessage = document.getElementById('error-message');

    /* ===== ABSOLUTE ZERO VALUES ===== */
    const ABS_ZERO = {
        celsius: -273.15,
        fahrenheit: -459.67,
        kelvin: 0
    };

    /* ===== CONVERSION FORMULAS ===== */
    const TO_CELSIUS = {
        celsius: (val) => val,
        fahrenheit: (val) => (val - 32) * 5 / 9,
        kelvin: (val) => val - 273.15
    };

    const FROM_CELSIUS = {
        celsius: (val) => val,
        fahrenheit: (val) => (val * 9 / 5) + 32,
        kelvin: (val) => val + 273.15
    };

    /* ===== VALIDATE INPUT ===== */
    function validateInput(value) {
        if (value === '' || value === null || value === undefined) {
            showError('Please enter a temperature value.');
            return false;
        }

        const num = parseFloat(value);

        if (isNaN(num)) {
            showError('Please enter a valid numeric value.');
            return false;
        }

        return true;
    }

    /* ===== CHECK ABSOLUTE ZERO VIOLATION ===== */
    function isBelowAbsoluteZero(value, unit) {
        return value < ABS_ZERO[unit];
    }

    /* ===== CONVERT TEMPERATURE ===== */
    function convertTemperature(value, fromUnitVal) {
        const celsius = TO_CELSIUS[fromUnitVal](value);

        return {
            celsius: celsius,
            fahrenheit: FROM_CELSIUS.fahrenheit(celsius),
            kelvin: FROM_CELSIUS.kelvin(celsius)
        };
    }

    /* ===== FORMAT RESULT ===== */
    function formatValue(value) {
        const rounded = Math.round(value * 100) / 100;
        if (Number.isInteger(rounded)) {
            return rounded.toString();
        }
        return rounded.toFixed(2).replace(/\.?0+$/, '');
    }

    /* ===== SHOW ERROR MESSAGE ===== */
    function showError(message) {
        errorMessage.textContent = message;
        errorMessage.classList.add('visible');
        resultArea.innerHTML = `
            <p class="error-result">⚠ ${message}</p>
            <p class="result-placeholder"></p>
        `;
    }

    /* ===== CLEAR ERROR ===== */
    function clearError() {
        errorMessage.textContent = '';
        errorMessage.classList.remove('visible');
    }

    /* ===== DISPLAY RESULT ===== */
    function displayResult(conversions, targetUnit) {
        clearError();

        let html = '';

        if (targetUnit === 'all') {
            html = `
                <div class="result-row">
                    <span class="result-label">Celsius (°C)</span>
                    <span class="result-value">${formatValue(conversions.celsius)} °C</span>
                </div>
                <div class="result-row">
                    <span class="result-label">Fahrenheit (°F)</span>
                    <span class="result-value">${formatValue(conversions.fahrenheit)} °F</span>
                </div>
                <div class="result-row">
                    <span class="result-label">Kelvin (K)</span>
                    <span class="result-value">${formatValue(conversions.kelvin)} K</span>
                </div>
            `;
        } else {
            const unitLabels = {
                celsius: 'Celsius (°C)',
                fahrenheit: 'Fahrenheit (°F)',
                kelvin: 'Kelvin (K)'
            };

            html = `
                <div class="result-row">
                    <span class="result-label">${unitLabels[targetUnit]}</span>
                    <span class="result-value">${formatValue(conversions[targetUnit])} ${
                        targetUnit === 'kelvin' ? 'K' : '°' + (targetUnit === 'celsius' ? 'C' : 'F')
                    }</span>
                </div>
            `;
        }

        resultArea.innerHTML = html;
    }

    /* ===== HANDLE CONVERT ===== */
    function handleConvert() {
        const rawValue = tempInput.value.trim();
        clearError();

        if (!validateInput(rawValue)) {
            return;
        }

        const inputValue = parseFloat(rawValue);
        const fromUnitVal = fromUnit.value;

        if (isBelowAbsoluteZero(inputValue, fromUnitVal)) {
            showError(
                `Error: Temperature cannot be below absolute zero (${ABS_ZERO[fromUnitVal]} ${
                    fromUnitVal === 'kelvin' ? 'K' : '°' + (fromUnitVal === 'celsius' ? 'C' : 'F')
                }).`
            );
            return;
        }

        const conversions = convertTemperature(inputValue, fromUnitVal);
        displayResult(conversions, toUnit.value);
    }

    /* ===== EVENT LISTENERS ===== */
    convertBtn.addEventListener('click', handleConvert);

    tempInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleConvert();
        }
    });

    tempInput.addEventListener('input', () => {
        const val = parseFloat(tempInput.value);

        if (tempInput.value === '' || isNaN(val)) {
            clearError();
            resultArea.innerHTML = '<p class="result-placeholder">Your converted results will appear here</p>';
            return;
        }

        if (val < ABS_ZERO[fromUnit.value]) {
            showError(
                `Error: Temperature cannot be below absolute zero (${ABS_ZERO[fromUnit.value]} ${
                    fromUnit.value === 'kelvin' ? 'K' : '°' + (fromUnit.value === 'celsius' ? 'C' : 'F')
                }).`
            );
        }
    });

    fromUnit.addEventListener('change', () => {
        const val = parseFloat(tempInput.value);

        if (tempInput.value !== '' && !isNaN(val)) {
            if (val < ABS_ZERO[fromUnit.value]) {
                showError(
                    `Error: Temperature cannot be below absolute zero (${ABS_ZERO[fromUnit.value]} ${
                        fromUnit.value === 'kelvin' ? 'K' : '°' + (fromUnit.value === 'celsius' ? 'C' : 'F')
                    }).`
                );
            } else {
                clearError();
            }
        }
    });
});
