document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');
    if (!id) {
        alert('No employee ID provided');
        window.location.href = 'employees.html';
        return;
    }

    const form = document.getElementById('edit-form');
    const alertContainer = document.getElementById('alert-container');
    const firstNameInput = document.getElementById('firstName');
    const lastNameInput = document.getElementById('lastName');
    const emailInput = document.getElementById('email');
    const ageInput = document.getElementById('age');
    const departmentInput = document.getElementById('department');

    axios.get(`https://dummyjson.com/users/${id}`)
        .then(response => {
            const user = response.data;
            firstNameInput.value = user.firstName;
            lastNameInput.value = user.lastName;
            emailInput.value = user.email;
            ageInput.value = user.age;
            departmentInput.value = user.company.department;
        })
        .catch(error => {
            console.error('Error fetching employee:', error);
            showAlert('Error loading employee data', 'danger');
        });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const firstName = firstNameInput.value.trim();
        const lastName = lastNameInput.value.trim();
        const email = emailInput.value.trim();
        const age = parseInt(ageInput.value);
        const department = departmentInput.value.trim();

        if (!firstName || !lastName || !email || isNaN(age) || !department) {
            showAlert('All fields are required. Age must be a number.', 'danger');
            return;
        }
        if (!email.includes('@')) {
            showAlert('Email must contain @', 'danger');
            return;
        }

        const data = { firstName, lastName, email, age, department };

        axios.put(`https://dummyjson.com/users/${id}`, data)
            .then(() => {
                showAlert('Employee updated successfully', 'success');
                setTimeout(() => window.location.href = 'employees.html', 2000);
            })
            .catch(error => {
                console.error('Error updating employee:', error);
                showAlert('Error updating employee', 'danger');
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