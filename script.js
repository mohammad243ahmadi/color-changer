// Select DOM elements
const colorDisplay = document.getElementById('colorDisplay');
const colorButtonsContainer = document.getElementById('colorButtons');
const customColorInput = document.getElementById('customColor');
const applyButton = document.getElementById('applyColor');

// Default colors
const defaultColors = ['red', 'blue', 'green', 'purple'];
let activeColor = '';

// Function to check if a color is valid
function isValidColor(color) {
    const s = new Option().style;
    s.color = color;
    return s.color !== '';
}

// Function to create a color button
function createColorButton(color) {
    const button = document.createElement('button');
    button.className = 'color-btn';
    button.textContent = color;
    button.style.backgroundColor = color;
    button.setAttribute('data-color', color);
    
    // Add click event
    button.addEventListener('click', function() {
        setActiveColor(color);
    });
    
    return button;
}

// Function to set the active color
function setActiveColor(color) {
    if (activeColor === color) return;
    
    activeColor = color;
    colorDisplay.style.backgroundColor = color;
    colorDisplay.textContent = color;
    
    // Update active state on buttons
    document.querySelectorAll('.color-btn').forEach(btn => {
        if (btn.getAttribute('data-color') === color) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

// Function to add a new color
function addNewColor(color) {
    color = color.toLowerCase().trim();
    
    // Validate color
    if (!isValidColor(color)) {
        showError('Please enter a valid color name or hex code');
        return false;
    }
    
    // Check if color already exists
    const existingButtons = Array.from(document.querySelectorAll('.color-btn'));
    const colorExists = existingButtons.some(btn => 
        btn.getAttribute('data-color').toLowerCase() === color
    );
    
    if (colorExists) {
        showError('This color already exists!');
        return false;
    }
    
    // Create and add the new color button
    const newButton = createColorButton(color);
    colorButtonsContainer.appendChild(newButton);
    setActiveColor(color);
    
    // Clear input and hide any error
    customColorInput.value = '';
    hideError();
    
    return true;
}

// Function to show error message
function showError(message) {
    let errorElement = document.querySelector('.error-message');
    
    if (!errorElement) {
        errorElement = document.createElement('div');
        errorElement.className = 'error';
        document.querySelector('.custom-color').appendChild(errorElement);
    }
    
    errorElement.textContent = message;
    errorElement.style.display = 'block';
}

// Function to hide error message
function hideError() {
    const errorElement = document.querySelector('.error');
    if (errorElement) {
        errorElement.style.display = 'none';
    }
}

// Initialize the app
function init() {
    // Add default color buttons
    defaultColors.forEach(color => {
        const button = createColorButton(color);
        colorButtonsContainer.appendChild(button);
    });
    
    // Set the first color as active by default
    if (defaultColors.length > 0) {
        setActiveColor(defaultColors[0]);
    }
    
    // Add event listeners
    applyButton.addEventListener('click', function() {
        if (customColorInput.value) {
            addNewColor(customColorInput.value);
        }
    });
    
    customColorInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && customColorInput.value) {
            addNewColor(customColorInput.value);
        }
    });
}

// Start the application
init();
