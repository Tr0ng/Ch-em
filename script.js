// Bắt đầu ứng dụng & Phát nhạc
function startApp() {
    playMusic();
    nextScreen('screen-date');
}

// Hàm phát nhạc
function playMusic() {
    const music = document.getElementById('bg-music');
    music.play().then(() => {
        document.getElementById('music-btn').innerText = '🎵';
    }).catch(err => {
        console.log("Cần tương tác để phát nhạc:", err);
    });
}

// Hàm Bật / Tắt nhạc khi nhấn nút tròn ở góc
function toggleMusic() {
    const music = document.getElementById('bg-music');
    const btn = document.getElementById('music-btn');
    
    if (music.paused) {
        music.play();
        btn.innerText = '🎵';
    } else {
        music.pause();
        btn.innerText = '🔇';
    }
}

// Chuyển màn hình
function nextScreen(screenId) {
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => {
        screen.classList.remove('active');
        setTimeout(() => {
            if(!screen.classList.contains('active')) {
                screen.style.display = 'none';
            }
        }, 800);
    });

    const next = document.getElementById(screenId);
    next.style.display = 'flex';
    setTimeout(() => {
        next.classList.add('active');
    }, 50);
}

function goToMap(time) {
    nextScreen('screen-map');
    
    setTimeout(() => {
        startDate();
    }, 4000);
}

// Lịch trình hẹn hò
const stages = [
    {
        emoji: '🛬',
        title: 'Ga đến Nội Bài',
        desc: 'Cuối cùng em cũng ra rồi! Bay từ Hong Kong về có mệt lắm không? Đưa vali đây anh xách cho, mình chuẩn bị "đi trốn" nhé.',
        choices: [
            { text: 'Ôm anh một cái đã 🤗', nextStage: 1 },
            { text: 'Mình đi đâu thế anh? 👀', nextStage: 1 }
        ]
    },
    {
        emoji: '🌊',
        title: 'Vi vu biển xanh',
        desc: 'Anh đã bí mật đặt vé cho hai đứa đi biển mấy ngày nay rồi. Tạm gác lại mọi bộn bề, chỉ có biển xanh, cát trắng và chúng mình thôi.',
        choices: [
            { text: 'Cùng ngắm hoàng hôn 🌅', nextStage: 2 },
            { text: 'Nắm tay dạo bờ biển 👫', nextStage: 2 }
        ]
    },
    {
        emoji: '🍜',
        title: 'Trở lại Hà Nội',
        desc: 'Chơi biển chán rồi, ngày cuối cùng mình dành trọn cho Hà Nội nhé. Ở Hong Kong toàn dimsum, hôm nay em muốn phở bò hay bún chả?',
        choices: [
            { text: 'Phở bò nóng hổi 🍲', nextStage: 3 },
            { text: 'Bún chả Hà Nội nha 🥢', nextStage: 3 }
        ]
    },
    {
        emoji: '🛵',
        title: 'Đêm Hà Nội bình yên',
        desc: 'Ăn no rồi, ngồi sau xe ôm eo anh, mình làm một vòng Hồ Tây đón gió mát. Tranh thủ ôm anh đi, mai lại bay rồi.',
        choices: [
            { text: 'Tựa cằm lên vai anh 🥰', nextStage: 4 },
            { text: 'Siết tay anh thật chặt 🤝', nextStage: 4 }
        ]
    },
    {
        emoji: '🛫',
        title: 'Ga đi Nội Bài',
        desc: 'Thời gian trôi nhanh quá. Đến lúc phải tiễn em về lại Hong Kong rồi. Đừng khóc nhé, vì khoảng cách này sẽ không kéo dài mãi đâu.',
        choices: [
            { text: 'Hứa sẽ sớm gặp lại nhé 🥺', nextStage: 5 },
            { text: 'Ôm anh trước khi vào cửa 🫂', nextStage: 5 }
        ]
    }
];

let currentStageIndex = 0;

function startDate() {
    currentStageIndex = 0;
    renderStage(currentStageIndex);
    nextScreen('screen-stages');
}

function renderStage(index) {
    if (index >= stages.length) {
        nextScreen('screen-end');
        return;
    }

    const stage = stages[index];
    document.getElementById('stage-emoji').innerText = stage.emoji;
    document.getElementById('stage-title').innerText = stage.title;
    document.getElementById('stage-desc').innerText = stage.desc;

    const choicesContainer = document.getElementById('stage-choices');
    choicesContainer.innerHTML = ''; 

    stage.choices.forEach(choice => {
        const btn = document.createElement('button');
        btn.innerText = choice.text;
        btn.onclick = () => renderStage(choice.nextStage);
        choicesContainer.appendChild(btn);
    });
}