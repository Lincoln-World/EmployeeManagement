document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');
    if (!id) {
        alert('No employee ID provided');
        window.location.href = 'employees.html';
        return;
    }

    const photo = document.getElementById('photo');
    const firstName = document.getElementById('firstName');
    const lastName = document.getElementById('lastName');
    const email = document.getElementById('email');
    const phone = document.getElementById('phone');
    const age = document.getElementById('age');
    const gender = document.getElementById('gender');
    const department = document.getElementById('department');
    const title = document.getElementById('title');
    const editBtn = document.getElementById('edit-btn');
    const deleteBtn = document.getElementById('delete-btn');
    const alertContainer = document.getElementById('alert-container');

    editBtn.href = `edit-employee.html?id=${id}`;

    axios.get(`https://dummyjson.com/users/${id}`)
        .then(response => {
            const user = response.data;
            photo.src = user.image;
            firstName.textContent = user.firstName;
            lastName.textContent = user.lastName;
            email.textContent = user.email;
            phone.textContent = user.phone;
            age.textContent = user.age;
            gender.textContent = user.gender;
            department.textContent = user.company.department;
            title.textContent = user.company.title;
        })
        .catch(error => {
            console.error('Error fetching employee:', error);
            showAlert('Error loading employee data', 'danger');
        });

    deleteBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to delete this employee?')) {
            axios.delete(`https://dummyjson.com/users/${id}`)
                .then(() => {
                    showAlert('Employee deleted successfully', 'success');
                    setTimeout(() => window.location.href = 'employees.html', 2000);
                })
                .catch(error => {
                    console.error('Error deleting employee:', error);
                    showAlert('Error deleting employee', 'danger');
                });
        }
    });

    function showAlert(message, type) {
        const alert = document.createElement('div');
        alert.classList.add('alert', `alert-${type}`);
        alert.textContent = message;
        alertContainer.appendChild(alert);
        setTimeout(() => alert.remove(), 3000);
    }
});