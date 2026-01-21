// === 이모지 모음 ===
const emojis = ['📃','🎲','📖','🔎','💻','📅','💴','✒️','📁','📌','⏳']

// === 즐찾 목록 ===
let bookmarks = [];

// === 시계기능 ===
function updateClock() {
    // 현재시간 가져오기
    const now = new Date();

    // 시, 분, 초
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    // 웹페이지에 띄우기
    const hourHTML = document.querySelector('.hour');
    const minuteHTML = document.querySelector('.minute');
    const secondHTML = document.querySelector('.second');

    hourHTML.textContent = hours;
    minuteHTML.textContent = minutes;
    secondHTML.textContent = seconds;
}

setInterval(updateClock, 1000);
updateClock();

// === 검색기능 ===
const searchbox = document.querySelector('.search_box')
const searchinput = document.querySelector('.search');
searchinput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        const query = searchinput.value;
        
        if (query) {
            window.open(`https://www.google.com/search?q=${query}`, '_blank');
        } else {
            searchbox.classList.remove('error');

            void searchbox.offsetWidth;

            searchbox.classList.add('error');
            searchinput.placeholder = '⚠️검색어를 입력해주세요⚠️';
        }
    }
});

searchinput.addEventListener('input', function() {
    if (searchinput.value) {
        searchbox.classList.remove('error');
        searchinput.placeholder = '검색 및 URL 입력';
    }
});

// === 팝업창 ===
const modal = document.querySelector('.modal')
const addBtn = document.querySelector('.add_bookmark_button')
const saveBtn = document.querySelector('.saveBtn')
const cancelBtn = document.querySelector('.cancelBtn')
const siteNameInput = document.querySelector('.siteName')
const siteUrlInput = document.querySelector('.siteUrl')

addBtn.addEventListener('click', () => {
    siteNameInput.value = '';
    siteUrlInput.value = '';
    modal.classList.add('active');
})

cancelBtn.addEventListener('click', () => {
    modal.classList.remove('active');
})

modal.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.classList.remove('active')
    }
})

siteNameInput.addEventListener('input', () => {
    if  (siteNameInput.value)
        siteNameInput.classList.remove('error')
})

siteUrlInput.addEventListener('input', () => {
    if  (siteUrlInput.value)
        siteUrlInput.classList.remove('error')
})

// === 저장 클릭 --> 즐찾 추가 ===
saveBtn.addEventListener('click', () => {
    const siteName = siteNameInput.value.trim();
    let siteUrl = siteUrlInput.value.trim();

    let isInput = true;                      

    if (!siteName) {
        siteNameInput.classList.add('error');
        isInput = false;
    }
    if (!siteUrl) {
        siteUrlInput.classList.add('error');
        isInput = false;
    }

    if (!isInput) {
        return;
    }
    
    // === https 붙이기 ===
    if (!siteUrl.startsWith('https://') && !siteUrl.startsWith('https://')) {
        siteUrl = 'https://' + siteUrl;
    } 

    // === 랜덤 이모지 고르기 ===
    const randomEmoje = emojis[Math.floor(Math.random() * emojis.length)];

    // === 새 즐찾 생성 ===
    const newBookmark = {
        name: siteName,
        url: siteUrl,
        icon: randomEmoje,
    }

    bookmarks.push(newBookmark);
    modal.classList.remove('active');
    saveBookmarks();
    displayBookmarks();
}); 

// === 즐찾 기능 ===
function displayBookmarks() {
    const grid = document.querySelector('.bookmarks_grid');
    grid.innerHTML = '';
    bookmarks.forEach((bookmark, index) => {
        const card = document.createElement('div');
        card.className = 'bookmark_card';
        card.innerHTML = `
            <a href='${bookmark.url}' target='blank'>
                <div class='bookmark_icon'>${bookmark.icon}</div>
                <div class='bookmark_name'>${bookmark.name}</div>
            </a>
            <button class='delete_btn' onclick='deleteBookmark(${index})'>🗑️</button>        
        `;

        grid.appendChild(card);
    });
}

// === 즐찾 삭제 ===
function deleteBookmark(index) {
    if (confirm('정말 삭제하시겠습니까?')) {
        bookmarks.splice(index, 1);
        saveBookmarks();
        displayBookmarks();
    }
}

// === local storage에 저장 ==
function saveBookmarks() {
    localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
}

// === local storage에 즐찾 불러오기 ===
function loadBookmarks() {
    const saved = localStorage.getItem('bookmarks');
    if (saved) {
        bookmarks = JSON.parse(saved);
    }
}

function init() {
    loadBookmarks();
    displayBookmarks();
}

init();