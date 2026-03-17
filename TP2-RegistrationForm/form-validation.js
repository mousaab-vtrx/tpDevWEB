document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('registrationForm');
    const biographyInput = document.getElementById('biography');
    const charCountDisplay = document.getElementById('charCount');
    const formMessage = document.getElementById('formMessage');

    if (biographyInput) {
        biographyInput.addEventListener('input', function() {
            charCountDisplay.textContent = this.value.length;
        });
    }

    form.addEventListener('submit', function(event) {
        event.preventDefault();
        
        formMessage.className = 'form-message';
        formMessage.textContent = '';

        if (!validateForm()) {
            showError('Veuillez corriger les erreurs dans le formulaire.');
            return;
        }

        showSuccess('Inscription réussie! Vérifiez votre email pour confirmer votre compte.');
        
        setTimeout(() => {
            form.reset();
            charCountDisplay.textContent = '0';
        }, 2000);
    });

    function validateForm() {
        let isValid = true;

        const firstName = document.getElementById('firstName');
        if (!validateTextField(firstName, 'firstNameError', 'Le prénom doit contenir au moins 2 caractères')) {
            isValid = false;
        }

        const lastName = document.getElementById('lastName');
        if (!validateTextField(lastName, 'lastNameError', 'Le nom doit contenir au moins 2 caractères')) {
            isValid = false;
        }

        const email = document.getElementById('email');
        if (!validateEmail(email)) {
            isValid = false;
        }

        const phone = document.getElementById('phone');
        if (!validatePhone(phone)) {
            isValid = false;
        }

        const birthDate = document.getElementById('birthDate');
        if (!validateBirthDate(birthDate)) {
            isValid = false;
        }

        const genderSelection = document.querySelector('input[name="gender"]:checked');
        if (!genderSelection) {
            showFieldError('genderError', 'Veuillez sélectionner un genre.');
            isValid = false;
        } else {
            clearFieldError('genderError');
        }

        const country = document.getElementById('country');
        if (!country.value) {
            showFieldError('countryError', 'Veuillez sélectionner un pays.');
            isValid = false;
        } else {
            clearFieldError('countryError');
        }

        const password = document.getElementById('password');
        if (!validatePassword(password)) {
            isValid = false;
        }

        const passwordConfirm = document.getElementById('passwordConfirm');
        if (!validatePasswordConfirmation(password, passwordConfirm)) {
            isValid = false;
        }

        const interests = document.querySelectorAll('input[name="interests"]:checked');
        if (interests.length === 0) {
            showFieldError('interestsError', 'Veuillez sélectionner au moins un centre d\'intérêt.');
            isValid = false;
        } else {
            clearFieldError('interestsError');
        }

        const biography = document.getElementById('biography');
        if (!validateTextField(biography, 'biographyError', 'La biographie doit contenir au moins 20 caractères')) {
            isValid = false;
        }

        const profilePhoto = document.getElementById('profilePhoto');
        if (!validateFileUpload(profilePhoto)) {
            isValid = false;
        }

        const agreeTerms = document.getElementById('agreeTerms');
        if (!agreeTerms.checked) {
            showFieldError('agreeTermsError', 'Vous devez accepter les conditions d\'utilisation.');
            isValid = false;
        } else {
            clearFieldError('agreeTermsError');
        }

        return isValid;
    }

    function validateTextField(field, errorElementId, errorMessage) {
        const value = field.value.trim();
        if (value.length < field.minLength) {
            showFieldError(errorElementId, errorMessage);
            return false;
        }
        clearFieldError(errorElementId);
        return true;
    }

    function validateEmail(emailField) {
        const email = emailField.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!email) {
            showFieldError('emailError', 'Veuillez entrer une adresse email.');
            return false;
        }
        
        if (!emailRegex.test(email)) {
            showFieldError('emailError', 'Veuillez entrer une adresse email valide.');
            return false;
        }
        
        clearFieldError('emailError');
        return true;
    }

    function validatePhone(phoneField) {
        const phone = phoneField.value.replace(/\s/g, '');
        const phoneRegex = /^(?:(?:\+|00)33|0)[1-9](?:[0-9]{8})$/;
        
        if (!phone) {
            showFieldError('phoneError', 'Veuillez entrer un numéro de téléphone.');
            return false;
        }
        
        if (!phoneRegex.test(phone)) {
            showFieldError('phoneError', 'Veuillez entrer un numéro de téléphone français valide.');
            return false;
        }
        
        clearFieldError('phoneError');
        return true;
    }

    function validateBirthDate(dateField) {
        const birthDate = dateField.value;
        
        if (!birthDate) {
            showFieldError('birthDateError', 'Veuillez entrer votre date de naissance.');
            return false;
        }
        
        const birth = new Date(birthDate);
        const today = new Date();
        let age = today.getFullYear() - birth.getFullYear();
        const monthDiff = today.getMonth() - birth.getMonth();
        
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
            age--;
        }
        
        if (age < 18) {
            showFieldError('birthDateError', 'Vous devez avoir au moins 18 ans pour vous inscrire.');
            return false;
        }
        
        clearFieldError('birthDateError');
        return true;
    }

    function validatePassword(passwordField) {
        const password = passwordField.value;
        
        if (!password) {
            showFieldError('passwordError', 'Veuillez entrer un mot de passe.');
            return false;
        }
        
        if (password.length < 8) {
            showFieldError('passwordError', 'Le mot de passe doit contenir au moins 8 caractères.');
            return false;
        }
        
        if (!/[a-z]/.test(password)) {
            showFieldError('passwordError', 'Le mot de passe doit contenir au moins une lettre minuscule.');
            return false;
        }
        
        if (!/[A-Z]/.test(password)) {
            showFieldError('passwordError', 'Le mot de passe doit contenir au moins une lettre majuscule.');
            return false;
        }
        
        if (!/\d/.test(password)) {
            showFieldError('passwordError', 'Le mot de passe doit contenir au moins un chiffre.');
            return false;
        }
        
        clearFieldError('passwordError');
        return true;
    }

    function validatePasswordConfirmation(passwordField, confirmField) {
        const password = passwordField.value;
        const confirm = confirmField.value;
        
        if (!confirm) {
            showFieldError('passwordConfirmError', 'Veuillez confirmer votre mot de passe.');
            return false;
        }
        
        if (password !== confirm) {
            showFieldError('passwordConfirmError', 'Les mots de passe ne correspondent pas.');
            return false;
        }
        
        clearFieldError('passwordConfirmError');
        return true;
    }

    function validateFileUpload(fileField) {
        const file = fileField.files[0];
        const maxSize = 5 * 1024 * 1024;
        const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
        
        if (!file) {
            showFieldError('profilePhotoError', 'Veuillez sélectionner une photo.');
            return false;
        }
        
        if (!allowedTypes.includes(file.type)) {
            showFieldError('profilePhotoError', 'Format de fichier non accepté. Utilisez JPG, PNG ou WebP.');
            return false;
        }
        
        if (file.size > maxSize) {
            showFieldError('profilePhotoError', 'La taille du fichier ne doit pas dépasser 5 MB.');
            return false;
        }
        
        clearFieldError('profilePhotoError');
        return true;
    }

    function showFieldError(errorElementId, message) {
        const errorElement = document.getElementById(errorElementId);
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.style.display = 'block';
        }
    }

    function clearFieldError(errorElementId) {
        const errorElement = document.getElementById(errorElementId);
        if (errorElement) {
            errorElement.textContent = '';
            errorElement.style.display = 'none';
        }
    }

    function showSuccess(message) {
        formMessage.textContent = message;
        formMessage.className = 'form-message success';
        formMessage.scrollIntoView({ behavior: 'smooth' });
    }

    function showError(message) {
        formMessage.textContent = message;
        formMessage.className = 'form-message error';
        formMessage.scrollIntoView({ behavior: 'smooth' });
    }

    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function() {
            let value = this.value.replace(/\D/g, '');
            
            if (value.length > 0) {
                if (value.startsWith('33')) {
                    value = '+33 ' + value.slice(2);
                } else if (value.startsWith('0')) {
                    value = '0' + value.slice(1);
                }
                
                if (value.length >= 10) {
                    value = value.slice(0, 2) + ' ' + 
                            value.slice(2, 4) + ' ' + 
                            value.slice(4, 6) + ' ' + 
                            value.slice(6, 8) + ' ' + 
                            value.slice(8, 10);
                }
            }
            
            this.value = value;
        });
    }
});
