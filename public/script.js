document.getElementById('feedbackForm').addEventListener('submit', async function(event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    const formStatus = document.getElementById('formStatus');

    if (!name || !email || !message) {
        formStatus.textContent = 'Please fill in all fields.';
        formStatus.className = 'error';
        return;
    }

    try {
        const response = await fetch('/feedback', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, message }),
        });

        const data = await response.json();

        if (data.success) {
            formStatus.textContent = 'Thank you for your feedback!';
            formStatus.className = 'success';
            document.getElementById('feedbackForm').reset();
        } else {
            formStatus.textContent = data.error || 'Something went wrong.';
            formStatus.className = 'error';
        }
    } catch (error) {
        formStatus.textContent = 'Server error. Please try again later.';
        formStatus.className = 'error';
    }
});
