/**
 * SI Unit Converter - JavaScript
 * Handles unit conversion logic with SI prefixes
 */

// ========================================
// Data: SI Base Units
// ========================================
const SI_QUANTITIES = [
    {
        id: 'length',
        name: 'الطول',
        baseUnit: 'متر',
        symbol: 'm',
        icon: '📏',
        description: 'قياس المسافة'
    },
    {
        id: 'mass',
        name: 'الكتلة',
        baseUnit: 'كيلوجرام',
        symbol: 'kg',
        icon: '⚖️',
        description: 'كمية المادة'
    },
    {
        id: 'time',
        name: 'الزمن',
        baseUnit: 'ثانية',
        symbol: 's',
        icon: '⏱️',
        description: 'الفترة الزمنية'
    },
    {
        id: 'current',
        name: 'شدة التيار الكهربائي',
        baseUnit: 'أمبير',
        symbol: 'A',
        icon: '⚡',
        description: 'تدفق الشحنات الكهربائية'
    },
    {
        id: 'temperature',
        name: 'درجة الحرارة',
        baseUnit: 'كلفن',
        symbol: 'K',
        icon: '🌡️',
        description: 'مقياس الطاقة الحرارية'
    },
    {
        id: 'amount',
        name: 'كمية المادة',
        baseUnit: 'مول',
        symbol: 'mol',
        icon: '🧪',
        description: 'عدد الجسيمات'
    },
    {
        id: 'luminosity',
        name: 'شدة الإضاءة',
        baseUnit: 'كانديلا',
        symbol: 'cd',
        icon: '💡',
        description: 'قوة الضوء المنبعث'
    }
];

// ========================================
// Data: SI Prefixes (from yotta to yocto)
// ========================================
const SI_PREFIXES = [
    { name: 'يوتا', symbol: 'Y', exponent: 24, value: '1,000,000,000,000,000,000,000,000' },
    { name: 'زيتا', symbol: 'Z', exponent: 21, value: '1,000,000,000,000,000,000,000' },
    { name: 'إكسا', symbol: 'E', exponent: 18, value: '1,000,000,000,000,000,000' },
    { name: 'بيتا', symbol: 'P', exponent: 15, value: '1,000,000,000,000,000' },
    { name: 'تيرا', symbol: 'T', exponent: 12, value: '1,000,000,000,000' },
    { name: 'جيجا', symbol: 'G', exponent: 9, value: '1,000,000,000' },
    { name: 'ميجا', symbol: 'M', exponent: 6, value: '1,000,000' },
    { name: 'كيلو', symbol: 'k', exponent: 3, value: '1,000' },
    { name: 'هيكتو', symbol: 'h', exponent: 2, value: '100' },
    { name: 'ديكا', symbol: 'da', exponent: 1, value: '10' },
    { name: '(الوحدة الأساسية)', symbol: '', exponent: 0, value: '1' },
    { name: 'ديسي', symbol: 'd', exponent: -1, value: '0.1' },
    { name: 'سنتي', symbol: 'c', exponent: -2, value: '0.01' },
    { name: 'ملي', symbol: 'm', exponent: -3, value: '0.001' },
    { name: 'مايكرو', symbol: 'μ', exponent: -6, value: '0.000001' },
    { name: 'نانو', symbol: 'n', exponent: -9, value: '0.000000001' },
    { name: 'بيكو', symbol: 'p', exponent: -12, value: '0.000000000001' },
    { name: 'فيمتو', symbol: 'f', exponent: -15, value: '0.000000000000001' },
    { name: 'أتو', symbol: 'a', exponent: -18, value: '0.000000000000000001' },
    { name: 'زيبتو', symbol: 'z', exponent: -21, value: '0.000000000000000000001' },
    { name: 'يوكتو', symbol: 'y', exponent: -24, value: '0.000000000000000000000001' }
];

// ========================================
// DOM Elements
// ========================================
const elements = {
    quantitySelect: document.getElementById('quantity-select'),
    quantityInfo: document.getElementById('quantity-info'),
    quantitySymbol: document.getElementById('quantity-symbol'),
    quantityUnit: document.getElementById('quantity-unit'),
    conversionArea: document.getElementById('conversion-area'),
    fromValue: document.getElementById('from-value'),
    fromPrefix: document.getElementById('from-prefix'),
    toValue: document.getElementById('to-value'),
    toPrefix: document.getElementById('to-prefix'),
    swapBtn: document.getElementById('swap-btn'),
    convertBtn: document.getElementById('convert-btn'),
    formulaDisplay: document.getElementById('formula-display'),
    formulaContent: document.getElementById('formula-content'),
    prefixesTableBody: document.getElementById('prefixes-table-body'),
    unitsGrid: document.getElementById('units-grid')
};

// ========================================
// State
// ========================================
let currentQuantity = null;

// ========================================
// Initialize Application
// ========================================
function init() {
    populateQuantitySelect();
    populatePrefixesTable();
    populateUnitsGrid();
    attachEventListeners();
}

// ========================================
// Populate Functions
// ========================================
function populateQuantitySelect() {
    SI_QUANTITIES.forEach(quantity => {
        const option = document.createElement('option');
        option.value = quantity.id;
        option.textContent = `${quantity.icon} ${quantity.name} (${quantity.symbol})`;
        elements.quantitySelect.appendChild(option);
    });
}

function populatePrefixSelects() {
    const baseSymbol = currentQuantity ? currentQuantity.symbol : '';
    
    // Clear existing options
    elements.fromPrefix.innerHTML = '';
    elements.toPrefix.innerHTML = '';
    
    SI_PREFIXES.forEach(prefix => {
        const displayText = prefix.exponent === 0 
            ? `${prefix.name} (${baseSymbol})`
            : `${prefix.name} (${prefix.symbol}${baseSymbol})`;
        
        const fromOption = document.createElement('option');
        fromOption.value = prefix.exponent;
        fromOption.textContent = displayText;
        elements.fromPrefix.appendChild(fromOption);
        
        const toOption = document.createElement('option');
        toOption.value = prefix.exponent;
        toOption.textContent = displayText;
        elements.toPrefix.appendChild(toOption);
    });
    
    // Set default selections (base unit for from, milli for to as example)
    elements.fromPrefix.value = '0';
    elements.toPrefix.value = '-3';
}

function populatePrefixesTable() {
    elements.prefixesTableBody.innerHTML = '';
    
    SI_PREFIXES.forEach(prefix => {
        const row = document.createElement('tr');
        row.dataset.exponent = prefix.exponent;
        
        const factorDisplay = prefix.exponent === 0 
            ? '1' 
            : `10<sup>${prefix.exponent}</sup>`;
        
        row.innerHTML = `
            <td class="prefix-name">${prefix.name}</td>
            <td class="prefix-symbol">${prefix.symbol || '—'}</td>
            <td class="prefix-factor">${factorDisplay}</td>
            <td class="prefix-value">${prefix.value}</td>
        `;
        
        elements.prefixesTableBody.appendChild(row);
    });
}

function populateUnitsGrid() {
    elements.unitsGrid.innerHTML = '';
    
    SI_QUANTITIES.forEach(quantity => {
        const card = document.createElement('div');
        card.className = 'unit-card';
        card.dataset.id = quantity.id;
        
        card.innerHTML = `
            <div class="unit-icon">${quantity.icon}</div>
            <div class="unit-details">
                <div class="unit-name">${quantity.name}</div>
                <div class="unit-base">${quantity.baseUnit}</div>
                <div class="unit-symbol">الرمز: ${quantity.symbol}</div>
            </div>
        `;
        
        card.addEventListener('click', () => {
            elements.quantitySelect.value = quantity.id;
            handleQuantityChange();
            // Scroll to converter
            elements.quantitySelect.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
        
        elements.unitsGrid.appendChild(card);
    });
}

// ========================================
// Event Handlers
// ========================================
function attachEventListeners() {
    elements.quantitySelect.addEventListener('change', handleQuantityChange);
    elements.fromValue.addEventListener('input', handleConversion);
    elements.fromPrefix.addEventListener('change', handleConversion);
    elements.toPrefix.addEventListener('change', handleConversion);
    elements.swapBtn.addEventListener('click', handleSwap);
    elements.convertBtn.addEventListener('click', handleConversion);
    
    // Enter key to convert
    elements.fromValue.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleConversion();
        }
    });
}

function handleQuantityChange() {
    const selectedId = elements.quantitySelect.value;
    
    if (!selectedId) {
        elements.quantityInfo.classList.add('hidden');
        elements.conversionArea.classList.add('hidden');
        currentQuantity = null;
        return;
    }
    
    currentQuantity = SI_QUANTITIES.find(q => q.id === selectedId);
    
    // Update quantity info display
    elements.quantitySymbol.textContent = currentQuantity.symbol;
    elements.quantityUnit.textContent = currentQuantity.baseUnit;
    elements.quantityInfo.classList.remove('hidden');
    elements.quantityInfo.classList.add('fade-in');
    
    // Show conversion area
    elements.conversionArea.classList.remove('hidden');
    elements.conversionArea.classList.add('fade-in');
    
    // Populate prefix selects with unit symbol
    populatePrefixSelects();
    
    // Clear previous values
    elements.fromValue.value = '';
    elements.toValue.value = '';
    elements.formulaDisplay.classList.add('hidden');
    
    // Focus on input
    elements.fromValue.focus();
}

function handleConversion() {
    const value = parseFloat(elements.fromValue.value);
    
    if (isNaN(value)) {
        elements.toValue.value = '';
        elements.formulaDisplay.classList.add('hidden');
        return;
    }
    
    const fromExponent = parseInt(elements.fromPrefix.value);
    const toExponent = parseInt(elements.toPrefix.value);
    
    // Calculate the conversion
    // Value in base unit = value × 10^fromExponent
    // Result = (value × 10^fromExponent) / 10^toExponent
    // Result = value × 10^(fromExponent - toExponent)
    const exponentDiff = fromExponent - toExponent;
    const result = value * Math.pow(10, exponentDiff);
    
    // Format the result
    elements.toValue.value = formatNumber(result);
    
    // Show formula
    showFormula(value, fromExponent, toExponent, result);
}

function handleSwap() {
    // Swap prefix selections
    const tempPrefix = elements.fromPrefix.value;
    elements.fromPrefix.value = elements.toPrefix.value;
    elements.toPrefix.value = tempPrefix;
    
    // If there's a result, make it the new input
    const resultValue = parseFloat(elements.toValue.value);
    if (!isNaN(resultValue)) {
        elements.fromValue.value = elements.toValue.value;
        handleConversion();
    }
}

// ========================================
// Helper Functions
// ========================================
function formatNumber(num) {
    // Handle very large or very small numbers with scientific notation
    if (num === 0) return '0';
    
    const absNum = Math.abs(num);
    
    if (absNum >= 1e15 || (absNum < 1e-10 && absNum !== 0)) {
        return num.toExponential(6);
    }
    
    // For regular numbers, format with appropriate decimal places
    if (Number.isInteger(num)) {
        return num.toLocaleString('ar-SA');
    }
    
    // Determine decimal places based on magnitude
    let decimals = 10;
    if (absNum >= 1000) decimals = 2;
    else if (absNum >= 1) decimals = 6;
    
    // Remove trailing zeros
    const formatted = parseFloat(num.toFixed(decimals));
    return formatted.toLocaleString('ar-SA', { maximumFractionDigits: decimals });
}

function showFormula(value, fromExp, toExp, result) {
    const fromPrefix = SI_PREFIXES.find(p => p.exponent === fromExp);
    const toPrefix = SI_PREFIXES.find(p => p.exponent === toExp);
    const baseSymbol = currentQuantity.symbol;
    
    const fromUnit = fromPrefix.symbol + baseSymbol;
    const toUnit = toPrefix.symbol + baseSymbol;
    
    const exponentDiff = fromExp - toExp;
    const exponentSign = exponentDiff >= 0 ? '+' : '';
    
    let formulaHTML = '';
    
    if (exponentDiff === 0) {
        formulaHTML = `${value} ${fromUnit} = ${formatNumber(result)} ${toUnit}`;
    } else {
        formulaHTML = `
            ${value} ${fromUnit} × 10<sup>${exponentSign}${exponentDiff}</sup> = ${formatNumber(result)} ${toUnit}
        `;
    }
    
    elements.formulaContent.innerHTML = formulaHTML;
    elements.formulaDisplay.classList.remove('hidden');
    elements.formulaDisplay.classList.add('fade-in');
    
    // Highlight relevant rows in table
    highlightTableRows(fromExp, toExp);
}

function highlightTableRows(fromExp, toExp) {
    // Remove existing highlights
    document.querySelectorAll('.prefixes-table tbody tr').forEach(row => {
        row.classList.remove('highlight');
    });
    
    // Add highlight to relevant rows
    document.querySelectorAll('.prefixes-table tbody tr').forEach(row => {
        const exp = parseInt(row.dataset.exponent);
        if (exp === fromExp || exp === toExp) {
            row.classList.add('highlight');
        }
    });
}

// ========================================
// Initialize on DOM Ready
// ========================================
document.addEventListener('DOMContentLoaded', init);
