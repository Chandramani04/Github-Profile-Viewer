let input = document.querySelector('input');
let btn = document.querySelector('.button');
let container = document.querySelector('.profile-card');

// fetch data from github api on button click
function fetchGitHubProfile(username) {
    const url = `https://api.github.com/users/${username}`;
    // fetch will return a promise 
    return fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok ' + response.statusText);
            }
            return response.json(); // response.json() also returns a promise
        });
}

function displayProfileData(data) { // valid data 

    let profileCard = `
        <!-- Profile Card -->
        <div class="bg-gray-800 rounded-2xl shadow-xl p-8">

            <!-- Top Section -->
            <div class="flex flex-col md:flex-row gap-6 items-center md:items-start">

                <!-- Avatar -->
                <img src="${data.avatar_url}" alt="Avatar"
                    class="w-32 h-32 rounded-full border-4 border-blue-500" />

                <!-- User Info -->
                <div class="text-center md:text-left">
                    <h2 class="text-3xl font-bold">${data.login}</h2>
                    <p class="text-gray-400">${data.name || ' '}</p>

                    <p class="mt-4 text-gray-300 max-w-xl">
                        ${data.bio || ' '}
                    </p>

                    <p class="mt-3 text-gray-400">
                        📍 ${data.location || ' '}
                    </p>

                    <a href="#" class="text-blue-400 hover:underline">
                        github.com/${data.login}
                    </a>
                </div>
            </div>

            <!-- Stats -->
            <div class="grid grid-cols-3 gap-6 text-center mt-10">

                <div class="bg-gray-700 p-5 rounded-xl">
                    <p class="text-2xl font-bold">${data.public_repos}</p>
                    <p class="text-gray-400">Repos</p>
                </div>

                <div class="bg-gray-700 p-5 rounded-xl">
                    <p class="text-2xl font-bold">${data.followers}</p>
                    <p class="text-gray-400">Followers</p>
                </div>

                <div class="bg-gray-700 p-5 rounded-xl">
                    <p class="text-2xl font-bold">${data.following}</p>
                    <p class="text-gray-400">Following</p>
                </div>

            </div>
        </div>`;

    container.innerHTML = profileCard;
    container.classList.remove('hidden');
}

function displayError(message){
    container.innerHTML = `<p class="text-red-500"> No profile found for "${input.value.trim()}" </p>`;
    container.classList.remove('hidden');
}


btn.addEventListener('click', () => {
    let username = input.value.trim();
    console.log(username);
    fetchGitHubProfile(username)
        .then(data => {
            displayProfileData(data);
        })
        .catch(error => {
           displayError(error.message);
        });
});

