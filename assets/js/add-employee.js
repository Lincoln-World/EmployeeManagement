document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('add-form');
    const alertContainer = document.getElementById('alert-container');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const firstName = document.getElementById('firstName').value.trim();
        const lastName = document.getElementById('lastName').value.trim();
        const email = document.getElementById('email').value.trim();
        const age = parseInt(document.getElementById('age').value);
        const department = document.getElementById('department').value.trim();

        if (!firstName || !lastName || !email || isNaN(age) || !department) {
            showAlert('All fields are required. Age must be a number.', 'danger');
            return;
        }
        if (!email.includes('@')) {
            showAlert('Email must contain @', 'danger');
            return;
        }

        const data = { firstName, lastName, email, age, department };

        axios.post('https://dummyjson.com/users/add', data)
            .then(() => {
                showAlert('Employee added successfully', 'success');
                setTimeout(() => window.location.href = 'employees.html', 2000);
            })
            .catch(error => {
                console.error('Error adding employee:', error);
                showAlert('Error adding employee', 'danger');
            });
    });

    function showAlert(message, type) {
        const alert = document.createElement('div');
        alert.classList.add('alert', `alert-${type}`);
        alert.textContent = message;
        alertContainer.appendChild(alert);
        setTimeout(() => alert.remove(), 3000);
    }
});