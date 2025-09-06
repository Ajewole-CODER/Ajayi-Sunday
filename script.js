// Minimal JavaScript for form submission handling (optional)

document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);

    // Create or select feedback element
    let feedback = document.getElementById('form-feedback');
    if (!feedback) {
        feedback = document.createElement('div');
        feedback.id = 'form-feedback';
        form.appendChild(feedback);
    }

    fetch(form.action, {
        method: 'POST',
        body: formData
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            feedback.textContent = 'Message sent!';
            feedback.className = 'feedback success';
            form.reset();
        } else {
            feedback.textContent = 'Error: ' + (data.error || 'Could not send message.');
            feedback.className = 'feedback error';
        }
    })
    .catch(() => {
        feedback.textContent = 'Network error.';
        feedback.className = 'feedback error';
    });
});
