// list
// filter

let userContainer = document.querySelector('.userContainer');
let searchInput = document.querySelector('#searchInput');

const users = [
    {
        profileUrl: 'https://images5.alphacoders.com/124/1242610.jpg',
        name: 'Max Mayfield',
        email: 'max@example.com',
    },
    {
        profileUrl: 'https://i.pinimg.com/736x/5d/cc/b3/5dccb31675cc3bab21b71d94589c9cd2.jpg',
        name: 'Steve',
        email: 'steve@example.com',
    },
    {
        profileUrl: 'https://static0.srcdn.com/wordpress/wp-content/uploads/2025/11/nell-fisher-as-holly-in-stranger-things-season-5.jpg',
        name: 'holly',
        email: 'holly@example.com',
    },
    {
        profileUrl: 'https://wallpapersok.com/images/thumbnail/dustin-yellow-cap-stranger-things-l7ekhc2dudv3xjdo.webp',
        name: 'dustin',
        email: 'dustin@example.com',
    },
    {
        profileUrl: 'https://images5.alphacoders.com/123/thumb-1920-1235296.jpg',
        name: 'lucas',
        email: 'lucas@example.com',
    },

    {
        profileUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTv5E_dWh6PvlhJ4qlVJXYQg1WBHGhtHs0npg&s',
        name: 'billy',
        email: 'billy@example.com',
    },
    {
        profileUrl: 'https://w0.peakpx.com/wallpaper/145/672/HD-wallpaper-david-harbour-jim-hopper-stranger-things.jpg',
        name: 'jim hopper',
        email: 'jim hopper@example.com',
    },
]

function renderUsers(arr) {

    userContainer.innerHTML = ''

    arr.map(function (obj) {
        let { profileUrl, name, email } = obj

        let divElem = document.createElement('div');
        divElem.className = 'userItem'
        divElem.innerHTML = `
            <div class="image">
                <img src=${profileUrl} alt="error loading image">
            </div>
            <div class="userDetails">
                <h3>${name}</h3>
                <p>${email}</p>
            </div>
        `
        userContainer.append(divElem);
    })
}

renderUsers(users); // initial render

function handleSearch(e) {
    let searchValue = e.target.value;
    let filteredUsers = users.filter(obj => {
        return (
            obj.name.toLowerCase().includes(searchValue.toLowerCase()) ||
            obj.email.toLowerCase().includes(searchValue.toLowerCase())
        )
    })
    renderUsers(filteredUsers)
}

searchInput.addEventListener('input', handleSearch)