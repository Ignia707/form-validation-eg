document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registrationForm');

    // Input and Error Elements
    const playerName = { input: document.getElementById('playerName'), error: document.getElementById('playerNameError') };
    const gameID = { input: document.getElementById('gameID'), error: document.getElementById('gameIDError') };
    const universityEmail = { input: document.getElementById('universityEmail'), error: document.getElementById('universityEmailError') };
    const phoneNumber = { input: document.getElementById('phoneNumber'), error: document.getElementById('phoneNumberError') };
    const registrationNumber = { input: document.getElementById('registrationNumber'), error: document.getElementById('registrationNumberError') };
    const age = { input: document.getElementById('age'), error: document.getElementById('ageError') };
    const inGameLevel = { input: document.getElementById('inGameLevel'), error: document.getElementById('inGameLevelError') };
    const yearOfStudy = { input: document.getElementById('yearOfStudy'), error: document.getElementById('yearOfStudyError') };
    const department = { input: document.getElementById('department'), error: document.getElementById('departmentError') };

    // Helper Functions
    const showError = (field, message) => {
        field.input.classList.add('invalid');
        field.error.textContent = message;
        field.error.classList.add('visible');
    };

    const clearError = (field) => {
        field.input.classList.remove('invalid');
        field.error.classList.remove('visible');
        field.error.textContent = '';
    };

    // Validation Logic
    const validateName = () => {
        if (!playerName.input.value.trim()) {
            showError(playerName, 'Player name is required.');
            return false;
        }
        clearError(playerName);
        return true;
    };

    const validateGameID = () => {
        if (!gameID.input.value.trim()) {
            showError(gameID, 'In-Game ID is required.');
            return false;
        }
        clearError(gameID);
        return true;
    };

    const validateEmail = () => {
        const emailValue = universityEmail.input.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailValue) {
            showError(universityEmail, 'University email is required.');
            return false;
        }
        if (!emailRegex.test(emailValue)) {
            showError(universityEmail, 'Please enter a valid email format.');
            return false;
        }
        if (!emailValue.endsWith('@snuchennai.edu.in')) {
            showError(universityEmail, 'Only @snuchennai.edu.in emails are accepted.');
            return false;
        }
        clearError(universityEmail);
        return true;
    };

    const validatePhone = () => {
        const phoneValue = phoneNumber.input.value.trim();
        const phoneRegex = /^[6-9]\d{9}$/; // Indian mobile number format
        if (!phoneValue) {
            showError(phoneNumber, 'Phone number is required.');
            return false;
        }
        if (!phoneRegex.test(phoneValue)) {
            showError(phoneNumber, 'Please enter a valid 10-digit mobile number.');
            return false;
        }
        clearError(phoneNumber);
        return true;
    };

    const validateRegNumber = () => {
        if (registrationNumber.input.value.trim().length !== 8) {
            showError(registrationNumber, 'Registration number must be 8 characters.');
            return false;
        }
        clearError(registrationNumber);
        return true;
    };

    const validateAge = () => {
        const ageValue = parseInt(age.input.value, 10);
        if (isNaN(ageValue) || ageValue < 18) {
            showError(age, 'You must be 18 or older to register.');
            return false;
        }
        clearError(age);
        return true;
    };

    const validateLevel = () => {
        const levelValue = parseInt(inGameLevel.input.value, 10);
        if (isNaN(levelValue) || levelValue < 300) {
            showError(inGameLevel, 'In-Game Level must be 300 or greater.');
            return false;
        }
        clearError(inGameLevel);
        return true;
    };

    const validateYear = () => {
        const yearValue = yearOfStudy.input.value;
        if (!yearValue) {
            showError(yearOfStudy, 'Please select your year of study.');
            return false;
        }
        if (yearValue === '1') {
            showError(yearOfStudy, 'Freshers (Year I) are not eligible.');
            return false;
        }
        clearError(yearOfStudy);
        return true;
    };

    const validateDept = () => {
        if (!department.input.value) {
            showError(department, 'Please select your department.');
            return false;
        }
        clearError(department);
        return true;
    };

    // Event Listeners for Real-Time Validation
    playerName.input.addEventListener('input', validateName);
    gameID.input.addEventListener('input', validateGameID);
    universityEmail.input.addEventListener('input', validateEmail);
    phoneNumber.input.addEventListener('input', validatePhone);
    registrationNumber.input.addEventListener('input', validateRegNumber);
    age.input.addEventListener('input', validateAge);
    inGameLevel.input.addEventListener('input', validateLevel);
    yearOfStudy.input.addEventListener('change', validateYear);
    department.input.addEventListener('change', validateDept);

    // Form Submission
    form.addEventListener('submit', (event) => {
        event.preventDefault();

        // Run all validations on submit to catch any untouched fields
        const isNameValid = validateName();
        const isGameIDValid = validateGameID();
        const isEmailValid = validateEmail();
        const isPhoneValid = validatePhone();
        const isRegNumValid = validateRegNumber();
        const isAgeValid = validateAge();
        const isLevelValid = validateLevel();
        const isYearValid = validateYear();
        const isDeptValid = validateDept();

        if (isNameValid && isGameIDValid && isEmailValid && isPhoneValid && isRegNumValid && isAgeValid && isLevelValid && isYearValid && isDeptValid) {
            alert('Registration Successful!');
            console.log('Form Submitted!');
            // form.submit(); // or send data via fetch/AJAX
        } else {
            console.log('Form has validation errors.');
        }
    });
});