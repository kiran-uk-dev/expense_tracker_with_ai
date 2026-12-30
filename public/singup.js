const signupForm = document.getElementById('signupForm');

signupForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    const message = document.getElementById('message');

    if (!name || !email || !password) {
        message.style.color = 'red';
        message.textContent = 'All fields are required';
        return;
    }

    try {
        const response = await axios.post('/api/auth/signup', {
            name,
            email,
            password
        });

        message.style.color = 'green';
        message.textContent = response.data.message || 'Signup successful!';

        signupForm.reset();
    } catch (error) {
        message.style.color = 'red';
        message.textContent = error.response?.data?.message || 'Unable to connect to server';
        console.error(error);
    }
});
