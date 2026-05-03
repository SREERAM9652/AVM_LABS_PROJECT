// Modal Logic
const modal = document.getElementById("enquiryModal");
const form = document.getElementById("enquiryForm");
const formMessage = document.getElementById("formMessage");
const submitBtn = document.getElementById("submitBtn");

function openModal(planName = '') {
    modal.style.display = "block";
    const planDropdown = document.getElementById('planSelection');
    if (planName) {
        planDropdown.value = planName;
    } else {
        planDropdown.value = "General Enquiry";
    }
}

function closeModal() {
    modal.style.display = "none";
    form.reset();
    formMessage.textContent = "";
    formMessage.className = "form-message";
}

// Close modal if user clicks outside of it
window.onclick = function(event) {
    if (event.target == modal) {
        closeModal();
    }
}

// API Endpoint for form submission
const API_URL = '/api/submit-form';

// Form Submission Logic
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // UI Feedback
    submitBtn.textContent = 'Submitting...';
    submitBtn.disabled = true;
    formMessage.textContent = '';
    formMessage.className = 'form-message';

    // Map the form fields to the exact keys expected by our local server.js
    const payload = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        city: document.getElementById('city').value,
        pincode: document.getElementById('pincode').value,
        plan: document.getElementById('planSelection').value
    };

    // Indian Phone Number Validation
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(payload.phone)) {
        formMessage.textContent = 'Please enter a valid 10-digit Indian mobile number.';
        formMessage.classList.add('error');
        submitBtn.textContent = 'Submit';
        submitBtn.disabled = false;
        return;
    }

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        const result = await response.json();

        if (response.ok && result.success) {
            formMessage.textContent = 'Form submitted successfully! Details saved to Excel.';
            formMessage.classList.add('success');
            form.reset();
            setTimeout(() => {
                closeModal();
            }, 3000);
        } else {
            throw new Error(result.error || 'Failed to submit form');
        }
    } catch (error) {
        console.error('Error submitting form:', error);
        formMessage.textContent = 'Network error or server issue. Please try again.';
        formMessage.classList.add('error');
    } finally {
        submitBtn.textContent = 'Submit';
        submitBtn.disabled = false;
    }
});
