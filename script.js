// DOM Elements
const loginToggle = document.getElementById('loginToggle');
const signupToggle = document.getElementById('signupToggle');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const cardHeader = document.querySelector('.card-header h1');

// Form elements
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const rememberMeCheckbox = document.getElementById('rememberMe');
const submitBtn = document.querySelector('.submit-btn');

const nameInput = document.getElementById('name');
const signupEmailInput = document.getElementById('signupEmail');
const signupPasswordInput = document.getElementById('signupPassword');
const confirmPasswordInput = document.getElementById('confirmPassword');
const termsCheckbox = document.getElementById('terms');
const signupSubmitBtn = document.getElementById('signupSubmitBtn');

// Modal elements
const successModal = document.getElementById('successModal');
const modalBtn = document.querySelector('.modal-btn');

// Loading spinner
const loadingSpinner = document.querySelector('.loading-spinner');

// Password toggle elements
const passwordToggle = document.getElementById('passwordToggle');
const signupPasswordToggle = document.getElementById('signupPasswordToggle');
const confirmPasswordToggle = document.getElementById('confirmPasswordToggle');

// Error message elements
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const nameError = document.getElementById('nameError');
const signupEmailError = document.getElementById('signupEmailError');
const signupPasswordError = document.getElementById('signupPasswordError');
const confirmPasswordError = document.getElementById('confirmPasswordError');
const termsError = document.getElementById('termsError') || document.createElement('span');

// Strength meter
const strengthFill = document.querySelector('.strength-fill');
const strengthText = document.querySelector('.strength-text');

// ============ FORM TOGGLE ============
loginToggle.addEventListener('click', () => {
    loginToggle.classList.add('active');
    signupToggle.classList.remove('active');
    loginForm.classList.add('active');
    signupForm.classList.remove('active');
    cardHeader.textContent = 'Welcome Back';
    document.getElementById('footerText').innerHTML = "Don't have an account? <a href='#' id='switchToSignup'>Sign up here</a>";
    clearAllErrors();
    resetForm();
});

signupToggle.addEventListener('click', () => {
    signupToggle.classList.add('active');
    loginToggle.classList.remove('active');
    signupForm.classList.add('active');
    loginForm.classList.remove('active');
    cardHeader.textContent = 'Create Account';
    document.getElementById('footerText').innerHTML = "Already have an account? <a href='#' id='switchToLogin'>Sign in here</a>";
    clearAllErrors();
    resetForm();
});

// ============ PASSWORD TOGGLE ============
passwordToggle.addEventListener('click', () => {
    const isPassword = passwordInput.type === 'password';
    passwordInput.type = isPassword ? 'text' : 'password';
    passwordToggle.innerHTML = isPassword
        ? '<i class="fas fa-eye-slash"></i>'
        : '<i class="fas fa-eye"></i>';
});

signupPasswordToggle.addEventListener('click', () => {
    const isPassword = signupPasswordInput.type === 'password';
    signupPasswordInput.type = isPassword ? 'text' : 'password';
    signupPasswordToggle.innerHTML = isPassword
        ? '<i class="fas fa-eye-slash"></i>'
        : '<i class="fas fa-eye"></i>';
});

confirmPasswordToggle.addEventListener('click', () => {
    const isPassword = confirmPasswordInput.type === 'password';
    confirmPasswordInput.type = isPassword ? 'text' : 'password';
    confirmPasswordToggle.innerHTML = isPassword
        ? '<i class="fas fa-eye-slash"></i>'
        : '<i class="fas fa-eye"></i>';
});

// ============ VALIDATION FUNCTIONS ============
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePassword(password) {
    return password.length >= 8;
}

function calculatePasswordStrength(password) {
    let strength = 0;
    
    // Length check
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    
    // Uppercase check
    if (/[A-Z]/.test(password)) strength++;
    
    // Lowercase check
    if (/[a-z]/.test(password)) strength++;
    
    // Number check
    if (/[0-9]/.test(password)) strength++;
    
    // Special character check
    if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) strength++;
    
    return strength;
}

function getPasswordStrengthLevel(strength) {
    if (strength <= 2) return 'weak';
    if (strength <= 3) return 'fair';
    if (strength <= 4) return 'good';
    return 'strong';
}

// ============ ERROR HANDLING ============
function clearError(input, errorElement) {
    input.classList.remove('error');
    errorElement.classList.remove('show');
}

function showError(input, errorElement, message) {
    input.classList.add('error');
    errorElement.textContent = message;
    errorElement.classList.add('show');
}

function clearAllErrors() {
    // Login form errors
    clearError(emailInput, emailError);
    clearError(passwordInput, passwordError);
    
    // Signup form errors
    clearError(nameInput, nameError);
    clearError(signupEmailInput, signupEmailError);
    clearError(signupPasswordInput, signupPasswordError);
    clearError(confirmPasswordInput, confirmPasswordError);
    termsError.classList.remove('show');
    
    // Reset password strength
    strengthFill.classList.remove('weak', 'fair', 'good', 'strong');
    strengthText.textContent = '';
}

function resetForm() {
    emailInput.value = '';
    passwordInput.value = '';
    nameInput.value = '';
    signupEmailInput.value = '';
    signupPasswordInput.value = '';
    confirmPasswordInput.value = '';
    termsCheckbox.checked = false;
    clearAllErrors();
    passwordInput.type = 'password';
    signupPasswordInput.type = 'password';
    passwordToggle.innerHTML = '<i class="fas fa-eye"></i>';
    signupPasswordToggle.innerHTML = '<i class="fas fa-eye"></i>';
}

// ============ REAL-TIME VALIDATION ============
emailInput.addEventListener('input', () => {
    clearError(emailInput, loginEmailError);
});

passwordInput.addEventListener('input', () => {
    clearError(passwordInput, loginPasswordError);
});

nameInput.addEventListener('input', () => {
    clearError(nameInput, signupNameError);
});

signupEmailInput.addEventListener('input', () => {
    clearError(signupEmailInput, signupEmailError);
});

signupPasswordInput.addEventListener('input', () => {
    clearError(signupPasswordInput, signupPasswordError);
    
    // Update password strength
    const password = signupPasswordInput.value;
    if (password) {
        const strength = calculatePasswordStrength(password);
        const level = getPasswordStrengthLevel(strength);
        
        strengthFill.classList.remove('weak', 'fair', 'good', 'strong');
        strengthFill.classList.add(level);
        
        const strengthLabels = {
            weak: 'Weak',
            fair: 'Fair',
            good: 'Good',
            strong: 'Strong'
        };
        strengthText.textContent = strengthLabels[level];
    } else {
        strengthFill.classList.remove('weak', 'fair', 'good', 'strong');
        strengthText.textContent = '';
    }
});

confirmPasswordInput.addEventListener('input', () => {
    clearError(confirmPasswordInput, confirmPasswordError);
});

// ============ MODAL MANAGEMENT ============
function openModal() {
    successModal.classList.add('show');
}

function closeModal() {
    successModal.classList.remove('show');
}

modalBtn.addEventListener('click', closeModal);

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && successModal.classList.contains('show')) {
        closeModal();
    }
});

// Close modal on background click
successModal.addEventListener('click', (e) => {
    if (e.target === successModal) {
        closeModal();
    }
});

// ============ LOADING SPINNER ============
function showLoadingSpinner() {
    loadingSpinner.classList.add('show');
}

function hideLoadingSpinner() {
    loadingSpinner.classList.remove('show');
}

// ============ FORM SUBMISSION ============
document.getElementById('loginSubmitBtn').addEventListener('click', async (e) => {
    e.preventDefault();
    
    // Clear previous errors
    clearError(emailInput, emailError);
    clearError(passwordInput, passwordError);
    
    // Get values
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    
    // Validate
    let hasError = false;
    
    if (!email) {
        showError(emailInput, emailError, 'Email is required');
        hasError = true;
    } else if (!validateEmail(email)) {
        showError(emailInput, emailError, 'Invalid email format');
        hasError = true;
    }
    
    if (!password) {
        showError(passwordInput, passwordError, 'Password is required');
        hasError = true;
    } else if (!validatePassword(password)) {
        showError(passwordInput, passwordError, 'Password must be at least 8 characters');
        hasError = true;
    }
    
    if (hasError) return;
    
    // Show loading spinner and submit
    showLoadingSpinner();
    
    // Simulate API call
    setTimeout(() => {
        hideLoadingSpinner();
        
        // Store remember me preference
        if (rememberMeCheckbox.checked) {
            localStorage.setItem('rememberedEmail', email);
            localStorage.setItem('rememberMe', 'true');
        } else {
            localStorage.removeItem('rememberedEmail');
            localStorage.removeItem('rememberMe');
        }
        
        // Show success modal
        openModal();
        resetForm();
    }, 2000);
});

document.getElementById('signupSubmitBtn').addEventListener('click', async (e) => {
    e.preventDefault();
    
    // Clear previous errors
    clearError(nameInput, nameError);
    clearError(signupEmailInput, signupEmailError);
    clearError(signupPasswordInput, signupPasswordError);
    clearError(confirmPasswordInput, confirmPasswordError);
    termsError.classList.remove('show');
    
    // Get values
    const name = nameInput.value.trim();
    const email = signupEmailInput.value.trim();
    const password = signupPasswordInput.value;
    const confirmPassword = confirmPasswordInput.value;
    const termsAccepted = termsCheckbox.checked;
    
    // Validate
    let hasError = false;
    
    if (!name) {
        showError(nameInput, nameError, 'Full name is required');
        hasError = true;
    } else if (name.length < 3) {
        showError(nameInput, nameError, 'Name must be at least 3 characters');
        hasError = true;
    }
    
    if (!email) {
        showError(signupEmailInput, signupEmailError, 'Email is required');
        hasError = true;
    } else if (!validateEmail(email)) {
        showError(signupEmailInput, signupEmailError, 'Invalid email format');
        hasError = true;
    }
    
    if (!password) {
        showError(signupPasswordInput, signupPasswordError, 'Password is required');
        hasError = true;
    } else if (!validatePassword(password)) {
        showError(signupPasswordInput, signupPasswordError, 'Password must be at least 8 characters');
        hasError = true;
    }
    
    if (!confirmPassword) {
        showError(confirmPasswordInput, confirmPasswordError, 'Please confirm your password');
        hasError = true;
    } else if (password !== confirmPassword) {
        showError(confirmPasswordInput, confirmPasswordError, 'Passwords do not match');
        hasError = true;
    }
    
    if (!termsAccepted) {
        termsError.textContent = 'You must accept the terms and conditions';
        termsError.classList.add('show');
        hasError = true;
    }
    
    if (hasError) return;
    
    // Show loading spinner and submit
    showLoadingSpinner();
    
    // Simulate API call
    setTimeout(() => {
        hideLoadingSpinner();
        
        // Show success modal
        openModal();
        resetForm();
    }, 2000);
});

// ============ KEYBOARD SHORTCUTS ============
document.addEventListener('keydown', (e) => {
    // Enter to submit
    if (e.key === 'Enter') {
        if (loginForm.classList.contains('active') && document.activeElement === passwordInput) {
            document.getElementById('loginSubmitBtn').click();
        } else if (signupForm.classList.contains('active') && 
                   (document.activeElement === nameInput || 
                    document.activeElement === signupEmailInput || 
                    document.activeElement === signupPasswordInput || 
                    document.activeElement === confirmPasswordInput)) {
            document.getElementById('signupSubmitBtn').click();
        }
    }
    
    // Ctrl+Shift to toggle forms
    if (e.ctrlKey && e.shiftKey) {
        if (loginToggle.classList.contains('active')) {
            signupToggle.click();
        } else {
            loginToggle.click();
        }
    }
});

// ============ INITIALIZATION ============
window.addEventListener('load', () => {
    // Load remembered email
    const rememberMe = localStorage.getItem('rememberMe');
    const rememberedEmail = localStorage.getItem('rememberedEmail');
    
    if (rememberMe === 'true' && rememberedEmail) {
        emailInput.value = rememberedEmail;
        rememberMeCheckbox.checked = true;
    }
});

// Add event delegation for footer links
document.addEventListener('click', (e) => {
    if (e.target.id === 'switchToSignup') {
        e.preventDefault();
        signupToggle.click();
    }
    if (e.target.id === 'switchToLogin') {
        e.preventDefault();
        loginToggle.click();
    }
});
