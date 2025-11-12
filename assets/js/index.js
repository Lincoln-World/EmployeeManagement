document.addEventListener('DOMContentLoaded', () => {
    const loading = document.getElementById('loading');
    const content = document.getElementById('dashboard-content');
    const totalEmployees = document.getElementById('total-employees');
    const totalDepartments = document.getElementById('total-departments');
    const recentEmployees = document.getElementById('recent-employees');

    axios.get('https://dummyjson.com/users')
        .then(response => {
            const data = response.data;
            totalEmployees.textContent = data.total;

            const departments = new Set(data.users.map(user => user.company.department));
            totalDepartments.textContent = departments.size;

            const recent = data.users.slice(-5).reverse(); // Assuming sorted ascending, reverse for newest first
            recent.forEach(user => {
                const li = document.createElement('li');
                li.classList.add('list-group-item');
                li.textContent = `${user.firstName} ${user.lastName}`;
                recentEmployees.appendChild(li);
            });

            loading.style.display = 'none';
            content.style.display = 'block';
        })
        .catch(error => {
            console.error('Error fetching data:', error);
            loading.innerHTML = '<p class="text-danger">Error loading data</p>';
        }
    );
});