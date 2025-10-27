const container = document.querySelector("#container");
const loading = document.querySelector("#loading");
const refreshBtn = document.querySelector("#refreshBtn");

const showLoading = () => {
    loading.classList.remove('hidden');
    container.style.opacity = '0.5';
};

const hideLoading = () => {
    loading.classList.add('hidden');
    container.style.opacity = '1';
};

const createUserCard = (user) => {
    const card = document.createElement('div');
    card.className = "bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 flex items-center transform hover:-translate-y-1";
    
    card.innerHTML = `
        <img class="w-24 h-24 rounded-full object-cover" src="${user.picture.large}" alt="${user.name.first}" loading="lazy">
        <div class="ml-6">
            <h5 class="text-lg font-semibold text-gray-800">${user.name.first} ${user.name.last}</h5>
            <p class="text-sm text-gray-600">${user.email}</p>
            <p class="text-sm text-gray-500 mt-1">${user.location.city}, ${user.location.country}</p>
        </div>
    `;
    
    return card;
};

const getUsers = async () => {
    try {
        showLoading();
        const response = await fetch("https://randomuser.me/api/?results=12");
        if (!response.ok) throw new Error('Failed to fetch users');
        
        const data = await response.json();
        container.innerHTML = ""  ;
        
        data.results.forEach(user => {
            const userCard = createUserCard(user);
            container.appendChild(userCard);
        });
    } catch (error) {
        container.innerHTML = `
            <div class="col-span-full text-center text-red-500 p-4">
                ${error.message}. Please try again.
            </div>
        `;
    } finally {
        hideLoading();
    }
};

// Initial load
getUsers();

// Event listener for refresh button
refreshBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const icon = refreshBtn.querySelector('.refresh-icon');
    icon.style.transform = 'rotate(360deg)';
    icon.style.transition = 'transform 0.5s ease';
    getUsers();
    setTimeout(() => {
        icon.style.transform = 'rotate(0deg)';
        icon.style.transition = 'none';
    }, 500);
});