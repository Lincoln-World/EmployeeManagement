let employees = [];

document.addEventListener('DOMContentLoaded', () => {
    const tableBody = document.getElementById('employee-table');
    const searchInput = document.getElementById('search');
    const alertContainer = document.getElementById('alert-container');

    axios.get('https://dummyjson.com/users')
    .then(response => {
        employees = response.data.users;
        renderTable(employees);
    })
    .catch(error => console.error('Error fetching employees:', error));

    searchInput.addEventListener('input', () => {
        const query = searchInput.value.toLowerCase();
        const filtered = employees.filter(user => 
            user.firstName.toLowerCase().includes(query) ||
            user.lastName.toLowerCase().includes(query) ||
            user.email.toLowerCase().includes(query) ||
            user.company.department.toLowerCase().includes(query)
        );
        renderTable(filtered);
    });

    function renderTable(data) {
        tableBody.innerHTML = '';
        data.forEach(user => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${user.id}</td>
                <td>${user.firstName}</td>
                <td>${user.lastName}</td>
                <td>${user.email}</td>
                <td>${user.age}</td>
                <td>${user.company.department}</td>
                <td>
                    <button class=" btn-sm"><a href="employee-details.html?id=${user.id}">View</a></button>
                    <button class=" btn-sm"><a href="edit-employee.html?id=${user.id}" >Edit</a></button>
                    <button class=" btn-sm delete-btn" data-id="${user.id}">Delete</button>
                </td>
            `;
            tableBody.appendChild(row);
        });

        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.dataset.id;
                if (confirm('Are you sure you want to delete this employee?')) {
                    axios.delete(`https://dummyjson.com/users/${id}`)
                    .then(() => {
                        employees = employees.filter(u => u.id !== parseInt(id));
                        renderTable(employees);
                        showAlert('Employee deleted successfully', 'success');
                    })
                    .catch(error => {
                        console.error('Error deleting employee:', error);
                        showAlert('Error deleting employee', 'danger');
                    });
                }
            });
        });
    }

    function showAlert(message, type) {
        const alert = document.createElement('div');
        alert.classList.add('alert', `alert-${type}`);
        alert.textContent = message;
        alertContainer.appendChild(alert);
        setTimeout(() => alert.remove(), 3000);
    }
});