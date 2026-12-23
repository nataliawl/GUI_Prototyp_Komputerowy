document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('multiStepForm');
    const steps = form.querySelectorAll('.step');
    const prevButton = form.querySelector('.prev');
    const nextButton = form.querySelector('.next');
    const stepNames = document.querySelectorAll('.step-name');
    const submitButton = form.querySelector('button[type="submit"]');
    let currentStep = 0;

    updateButtons();

    nextButton.addEventListener('click', () => {
        if (validateForm() && currentStep < steps.length - 1) {
            steps[currentStep].classList.remove('active');
            currentStep++;
            steps[currentStep].classList.add('active');
            updateButtons();
        }
    });

    prevButton.addEventListener('click', () => {
        if (currentStep > 0) {
            steps[currentStep].classList.remove('active');
            currentStep--;
            steps[currentStep].classList.add('active');
            updateButtons();
        }
    });

    form.addEventListener('submit', (event) => {
        if (!validateForm()) {
            event.preventDefault();
        }
    });

    function validateForm() {
        const currentInputs = steps[currentStep].querySelectorAll('input, textarea');
        let valid = true;
        currentInputs.forEach(input => {
            if (!input.checkValidity()) {
                input.reportValidity();
                valid = false;
            }
        });
        return valid;
    }

    function updateSummary() {
        document.getElementById('sum-firstName').textContent = form.firstName.value || '-';
        document.getElementById('sum-lastName').textContent = form.lastName.value || '-';
        document.getElementById('sum-email').textContent = form.email.value || '-';
        document.getElementById('sum-dogName').textContent = form.dog_name.value || '-';
        document.getElementById('sum-dogBreed').textContent = form.dog_breed.value || '-';
        const dogSizeChecked = form.querySelector('input[name="dog_size"]:checked');
        document.getElementById('sum-dogSize').textContent = dogSizeChecked ? dogSizeChecked.parentElement.textContent.trim() : '-';
        const paymentChecked = form.querySelector('input[name="payment"]:checked');
        document.getElementById('sum-payment').textContent = paymentChecked ? paymentChecked.parentElement.textContent.trim() : '-';
    }

    function updateButtons() {
        stepNames.forEach((name, index) => {
            name.classList.toggle('active', index === currentStep);
        });

        if (currentStep === 0) {
            prevButton.style.display = 'none';
        } else {
            prevButton.style.display = 'inline-block';
        }

        if (currentStep === steps.length - 1) {
            nextButton.style.display = 'none';
            submitButton.style.display = 'inline-block';
            updateSummary();
        } else {
            nextButton.style.display = 'inline-block';
            submitButton.style.display = 'none';
        }
    }
});