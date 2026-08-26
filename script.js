// Mobile Menu Toggle
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const sidebarToggle = document.getElementById('sidebarToggle');
const sidebar = document.getElementById('sidebar');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        mobileMenuToggle.classList.toggle('active');
    });
}

if (sidebarToggle && sidebar) {
    sidebarToggle.addEventListener('click', () => {
        sidebar.classList.toggle('active');
    });
}

// Login Form Validation
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = document.getElementById('email');
        const password = document.getElementById('password');
        const emailError = document.getElementById('emailError');
        const passwordError = document.getElementById('passwordError');
        
        let isValid = true;
        
        // Reset errors
        email.classList.remove('error');
        password.classList.remove('error');
        emailError.textContent = '';
        passwordError.textContent = '';
        
        // Email validation
        if (!email.value) {
            email.classList.add('error');
            emailError.textContent = 'Email is required';
            isValid = false;
        } else if (!isValidEmail(email.value)) {
            email.classList.add('error');
            emailError.textContent = 'Please enter a valid email';
            isValid = false;
        }
        
        // Password validation
        if (!password.value) {
            password.classList.add('error');
            passwordError.textContent = 'Password is required';
            isValid = false;
        } else if (password.value.length < 6) {
            password.classList.add('error');
            passwordError.textContent = 'Password must be at least 6 characters';
            isValid = false;
        }
        
        if (isValid) {
            // Simulate login
            console.log('Login successful');
            window.location.href = 'dashboard.html';
        }
    });
}

// Signup Form Validation
const signupForm = document.getElementById('signupForm');
if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const university = document.getElementById('university');
        const password = document.getElementById('password');
        const confirmPassword = document.getElementById('confirmPassword');
        
        const nameError = document.getElementById('nameError');
        const emailError = document.getElementById('emailError');
        const universityError = document.getElementById('universityError');
        const passwordError = document.getElementById('passwordError');
        const confirmPasswordError = document.getElementById('confirmPasswordError');
        
        let isValid = true;
        
        // Reset errors
        [name, email, university, password, confirmPassword].forEach(field => {
            field.classList.remove('error');
        });
        [nameError, emailError, universityError, passwordError, confirmPasswordError].forEach(error => {
            error.textContent = '';
        });
        
        // Name validation
        if (!name.value.trim()) {
            name.classList.add('error');
            nameError.textContent = 'Name is required';
            isValid = false;
        }
        
        // Email validation
        if (!email.value) {
            email.classList.add('error');
            emailError.textContent = 'Email is required';
            isValid = false;
        } else if (!isValidEmail(email.value)) {
            email.classList.add('error');
            emailError.textContent = 'Please enter a valid email';
            isValid = false;
        }
        
        // University validation
        if (!university.value) {
            university.classList.add('error');
            universityError.textContent = 'Please select a university';
            isValid = false;
        }
        
        // Password validation
        if (!password.value) {
            password.classList.add('error');
            passwordError.textContent = 'Password is required';
            isValid = false;
        } else if (password.value.length < 6) {
            password.classList.add('error');
            passwordError.textContent = 'Password must be at least 6 characters';
            isValid = false;
        }
        
        // Confirm password validation
        if (!confirmPassword.value) {
            confirmPassword.classList.add('error');
            confirmPasswordError.textContent = 'Please confirm your password';
            isValid = false;
        } else if (password.value !== confirmPassword.value) {
            confirmPassword.classList.add('error');
            confirmPasswordError.textContent = 'Passwords do not match';
            isValid = false;
        }
        
        if (isValid) {
            // Simulate signup
            console.log('Signup successful');
            window.location.href = 'dashboard.html';
        }
    });
}

// Email validation helper
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Search functionality
const searchInputs = document.querySelectorAll('.search-input');
searchInputs.forEach(input => {
    input.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        console.log('Searching for:', searchTerm);
        // Add search logic here
    });
});

// Filter functionality
const filterSelects = document.querySelectorAll('.filter-select');
filterSelects.forEach(select => {
    select.addEventListener('change', (e) => {
        console.log('Filter changed:', e.target.value);
        // Add filter logic here
    });
});

// Search button
const btnSearch = document.querySelector('.btn-search');
if (btnSearch) {
    btnSearch.addEventListener('click', () => {
        console.log('Search clicked');
        // Collect all filter values
        const filters = {
            university: document.querySelectorAll('.filter-select')[0]?.value,
            course: document.querySelectorAll('.filter-select')[1]?.value,
            year: document.querySelectorAll('.filter-select')[2]?.value,
            subject: document.querySelectorAll('.filter-select')[3]?.value
        };
        console.log('Filters:', filters);
        // Add search with filters logic here
    });
}

// Download buttons
const downloadButtons = document.querySelectorAll('.btn-primary');
downloadButtons.forEach(button => {
    if (button.textContent.includes('Download')) {
        button.addEventListener('click', (e) => {
            if (!e.target.closest('form')) {
                console.log('Downloading paper...');
                // Simulate download
                const originalText = button.textContent;
                button.textContent = 'Downloading...';
                button.disabled = true;
                
                setTimeout(() => {
                    button.textContent = 'Downloaded ✓';
                    setTimeout(() => {
                        button.textContent = originalText;
                        button.disabled = false;
                    }, 2000);
                }, 1500);
            }
        });
    }
});

// Preview buttons
const previewButtons = document.querySelectorAll('.btn-secondary');
previewButtons.forEach(button => {
    if (button.textContent.includes('Preview')) {
        button.addEventListener('click', () => {
            console.log('Opening preview...');
        });
    }
});

// Save for later functionality
const saveButtons = document.querySelectorAll('.btn-secondary');
saveButtons.forEach(button => {
    if (button.textContent.includes('Save')) {
        button.addEventListener('click', (e) => {
            const originalText = button.innerHTML;
            button.innerHTML = 'Saved ✓';
            button.style.background = 'var(--accent)';
            button.style.color = 'white';
            
            setTimeout(() => {
                button.innerHTML = originalText;
                button.style.background = '';
                button.style.color = '';
            }, 2000);
        });
    }
});

// Close sidebar on outside click (mobile)
document.addEventListener('click', (e) => {
    if (sidebar && sidebar.classList.contains('active')) {
        if (!sidebar.contains(e.target) && !sidebarToggle.contains(e.target)) {
            sidebar.classList.remove('active');
        }
    }
});

// Add smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

console.log('PYQ Hub initialized');