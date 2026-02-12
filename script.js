// --- Mock Data ---
const MOCK_VIDEOS = [
    {
        id: 1,
        title: "Interstellar - Official Trailer",
        desc: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
        thumb: "https://images6.alphacoders.com/543/543321.jpg",
        video: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
        category: "movie",
        views: "1.2M",
        duration: "2:34"
    },
    {
        id: 101,
        title: "The Fantastic Four: First Steps (2025)",
        desc: "Marvel's First Family creates a new future. 1080p Quality.",
        thumb: "https://images.alphacoders.com/135/1353386.jpeg", // Generic fantastic four wallpaper
        video: "file:///C:/Users/bhaga/Documents/movies/The.Fantastic.Four.First.Steps.2025.1080p.JHS.WEB-DL.mkv",
        category: "movie",
        views: "New",
        duration: "Full Movie"
    },
    {
        id: 102,
        title: "Tron: Ares (2025)",
        desc: "A highly sophisticated Program, Ares, is sent from the digital world into the real world. 10Bit HDRip.",
        thumb: "https://images7.alphacoders.com/133/1339943.jpeg", // Generic Tron wallpaper
        video: "file:///C:/Users/bhaga/Documents/movies/Tron.Ares.2025.1080p.10Bit.HEVC.HDRip.(Hindi+Tamil+Telugu.CA.mkv",
        category: "movie",
        views: "New",
        duration: "Full Movie"
    },
    {
        id: 103,
        title: "Nandanam (2002)",
        desc: "A classic drama. 1080p WEB-DL.",
        thumb: "https://upload.wikimedia.org/wikipedia/en/8/8f/Nandanam_poster.jpg", // Wiki poster or placeholder
        video: "file:///C:/Users/bhaga/Documents/movies/Nandanam.2002.1080p.8bit.HS.WEB-DL.AAC-2.0.x265.AVK.mkv",
        category: "movie",
        views: "Classic",
        duration: "Full Movie"
    },
    {
        id: 2,
        title: "The Dark Knight - Joker's Plan",
        desc: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham.",
        thumb: "https://images8.alphacoders.com/133/1335029.png",
        video: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
        category: "movie",
        views: "800K",
        duration: "4:15"
    },
    {
        id: 3,
        title: "Grand Tour: Into the Wild",
        desc: "The trio heads into the untamed wilderness of the Amazon.",
        thumb: "https://images3.alphacoders.com/712/712686.jpg",
        video: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
        category: "tv",
        views: "500K",
        duration: "1:20:00"
    }
];

// --- State Management ---
let videos = JSON.parse(localStorage.getItem('bkm_movies')) || MOCK_VIDEOS;
let isAdmin = false;

// --- DOM Elements ---
const app = document.getElementById('app');
const recommendedGrid = document.getElementById('recommended-grid');
const trendingGrid = document.getElementById('trending-grid');
const playerOverlay = document.getElementById('player-overlay');
const mainVideo = document.getElementById('main-video');
const closePlayer = document.getElementById('close-player');

// --- Initialization ---
// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    app.classList.remove('hidden');
    renderVideos();
    initAdmin();
    initUpload();
    initPlayer();
});

// --- Core Rendering ---
function renderVideos(filteredVideos = null) {
    const data = filteredVideos || videos;
    recommendedGrid.innerHTML = '';
    trendingGrid.innerHTML = '';

    // Render Hero if not filtering
    if (!filteredVideos) {
        renderHero(data[0]);
    }

    data.forEach(video => {
        const card = createVideoCard(video);
        recommendedGrid.appendChild(card.cloneNode(true));

        // Add listeners to clones
        const cards = document.querySelectorAll(`[data-id="${video.id}"]`);
        cards.forEach(c => c.onclick = () => openPlayer(video));
    });

    // Just some extra for trending for demo
    data.slice().reverse().forEach(video => {
        const card = createVideoCard(video);
        trendingGrid.appendChild(card);
        card.onclick = () => openPlayer(video);
    });
}

function renderHero(video) {
    const heroSection = document.getElementById('hero-carousel');
    if (!video || !heroSection) return;

    heroSection.innerHTML = `
        <div class="hero-content fade-in" style="background-image: linear-gradient(90deg, #050505 0%, rgba(5, 5, 5, 0.8) 40%, transparent 100%), url('${video.thumb}')">
            <div class="hero-details">
                <span class="hero-tag">TRENDING NOW</span>
                <h1 class="hero-title">${video.title}</h1>
                <p class="hero-desc">${video.desc}</p>
                <div class="hero-actions">
                    <button class="hero-play-btn" id="hero-play">
                        <i data-lucide="play"></i>
                        <span>Watch Now</span>
                    </button>
                    <button class="hero-info-btn">
                        <i data-lucide="info"></i>
                        <span>More Info</span>
                    </button>
                </div>
            </div>
        </div>
    `;
    lucide.createIcons();
    document.getElementById('hero-play').onclick = () => openPlayer(video);
}

function createVideoCard(video) {
    const card = document.createElement('div');
    card.className = 'video-card';
    card.dataset.id = video.id;
    card.tabIndex = 0; // For TV focus
    card.innerHTML = `
        <div class="thumbnail-box">
            <img src="${video.thumb}" alt="${video.title}" onerror="this.src='https://placehold.co/600x400/141414/white?text=BKM+Movies'">
            <span class="card-duration">${video.duration}</span>
        </div>
        <div class="card-info">
            <h3 class="card-title">${video.title}</h3>
            <div class="card-meta">${video.views} views • 2 days ago</div>
        </div>
    `;
    return card;
}

// --- Player Logic ---
function initPlayer() {
    closePlayer.onclick = () => {
        playerOverlay.classList.add('hidden');
        mainVideo.pause();
    };

    // Add error handling for unsupported formats (like MKV)
    mainVideo.onerror = () => {
        const errorMsg = "This video format (MKV/HEVC) is not supported by your browser. Please use MP4 or WebM.";
        console.error(errorMsg);
        alert(errorMsg);
        playerOverlay.classList.add('hidden');
    };

    const qToggle = document.getElementById('quality-toggle');
    const qMenu = document.getElementById('quality-menu');
    qToggle.onclick = (e) => {
        e.stopPropagation();
        qMenu.classList.toggle('hidden');
    };

    document.querySelectorAll('.quality-menu button').forEach(btn => {
        btn.onclick = () => {
            const q = btn.dataset.q;
            document.getElementById('current-quality').innerText = q;
            document.querySelectorAll('.quality-menu button').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            qMenu.classList.add('hidden');
            // In a real app, you'd switch video source here
            console.log(`Switching quality to ${q}`);
        };
    });
}

function openPlayer(video) {
    const isLocalFile = video.video.startsWith('file://');
    const isMKV = video.video.toLowerCase().endsWith('.mkv');

    if (isLocalFile && !window.location.protocol.startsWith('file')) {
        alert("Security Error: Browsers block 'file://' links when running on a web server. Please use the 'Scan Local Folder' button in the Admin menu to import these movies properly.");
        return;
    }

    if (isMKV) {
        console.warn("MKV detected. This may show a black screen in many browsers.");
    }

    document.getElementById('viewing-vtitle').innerText = video.title;
    mainVideo.src = video.video;
    playerOverlay.classList.remove('hidden');

    mainVideo.play().catch(err => {
        console.error("Playback failed:", err);
        if (isMKV) {
            alert("Black Screen? Your browser likely doesn't support MKV/HEVC. Please convert the file to MP4 (H.264) or try a different browser.");
        }
    });
}

// --- Admin & Upload Logic ---
function initAdmin() {
    const adminBtn = document.getElementById('admin-login-btn');
    const authModal = document.getElementById('admin-modal');
    const authBtn = document.getElementById('auth-admin-btn');
    const passInput = document.getElementById('admin-pass');
    const uploadTrigger = document.getElementById('upload-btn');

    adminBtn.onclick = () => authModal.classList.remove('hidden');

    authBtn.onclick = () => {
        if (passInput.value === 'bkm123') { // Secret pass
            isAdmin = true;
            uploadTrigger.classList.remove('hidden');
            authModal.classList.add('hidden');
            alert('Admin Mode Active!');
        } else {
            document.getElementById('auth-error').classList.remove('hidden');
        }
    };
}

function initUpload() {
    const uploadBtn = document.getElementById('upload-btn');
    const uploadModal = document.getElementById('upload-modal');
    const uploadForm = document.getElementById('upload-form');
    const closeModal = document.getElementById('close-upload');

    uploadBtn.onclick = () => uploadModal.classList.remove('hidden');
    closeModal.onclick = () => uploadModal.classList.add('hidden');

    uploadForm.onsubmit = (e) => {
        e.preventDefault();

        // Handle Manual Entry
        const vUrl = document.getElementById('up-video').value;
        if (vUrl) {
            const newVideo = {
                id: Date.now(),
                title: document.getElementById('up-title').value,
                desc: document.getElementById('up-desc').value,
                thumb: document.getElementById('up-thumb').value || 'https://placehold.co/600x400/141414/white?text=No+Thumb',
                video: vUrl,
                category: document.getElementById('up-category').value,
                views: "0",
                duration: "HD"
            };
            videos.unshift(newVideo);
            localStorage.setItem('bkm_movies', JSON.stringify(videos)); // Only saves manually added URLs
            renderVideos();
            uploadModal.classList.add('hidden');
            uploadForm.reset();
            alert('Video Published Successfully!');
        } else {
            alert('Please enter a URL or select a folder!');
        }
    };

    // Handle Folder Scan
    document.getElementById('folder-input').addEventListener('change', (e) => {
        const files = Array.from(e.target.files);
        const validExtensions = ['.mp4', '.mkv', '.webm', '.avi', '.mov'];
        let count = 0;

        files.forEach(file => {
            const ext = file.name.substring(file.name.lastIndexOf('.')).toLowerCase();
            if (validExtensions.includes(ext)) {
                const videoURL = URL.createObjectURL(file);
                const newVideo = {
                    id: Date.now() + Math.random(), // Unique ID
                    title: file.name.replace(/\./g, ' '), // Clean title
                    desc: "Imported from local folder",
                    thumb: 'https://placehold.co/600x400/141414/white?text=Local+Video',
                    video: videoURL,
                    category: 'movie',
                    views: "Local",
                    duration: (file.size / (1024 * 1024)).toFixed(0) + " MB"
                };
                videos.unshift(newVideo);
                count++;
            }
        });

        if (count > 0) {
            renderVideos();
            uploadModal.classList.add('hidden');
            alert(`Successfully imported ${count} movies directly from your folder!`);
        } else {
            alert('No video files found in the selected folder.');
        }
    });
}

// --- Search & Category Logic ---
document.getElementById('main-search').oninput = (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = videos.filter(v => v.title.toLowerCase().includes(term) || v.desc.toLowerCase().includes(term));
    renderVideos(filtered);
};

// Category Filtering
document.querySelectorAll('.nav-item').forEach(item => {
    item.onclick = (e) => {
        e.preventDefault();
        const category = item.dataset.view;

        // Update active state
        document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
        item.classList.add('active');

        if (category === 'home') {
            renderVideos(videos);
        } else if (category === 'movies') {
            renderVideos(videos.filter(v => v.category === 'movie'));
        } else if (category === 'tv-shows') {
            renderVideos(videos.filter(v => v.category === 'tv'));
        } else if (category === 'trending') {
            renderVideos(videos.slice(0, 3)); // Mock trending
        }
    };
});

// --- TV / D-Pad Support ---
window.addEventListener('keydown', (e) => {
    const focusable = Array.from(document.querySelectorAll('.video-card, .nav-item, button, input:not([type="hidden"])'))
        .filter(el => el.offsetParent !== null);

    const current = document.activeElement;
    if (!focusable.includes(current)) {
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
            focusable[0]?.focus();
        }
        return;
    }

    const rect = current.getBoundingClientRect();
    let bestMatch = null;
    let minDistance = Infinity;

    focusable.forEach(el => {
        if (el === current) return;
        const targetRect = el.getBoundingClientRect();

        // Directional logic
        let isMatch = false;
        if (e.key === 'ArrowRight' && targetRect.left >= rect.right) isMatch = true;
        if (e.key === 'ArrowLeft' && targetRect.right <= rect.left) isMatch = true;
        if (e.key === 'ArrowDown' && targetRect.top >= rect.bottom) isMatch = true;
        if (e.key === 'ArrowUp' && targetRect.bottom <= rect.top) isMatch = true;

        if (isMatch) {
            const distance = Math.sqrt(
                Math.pow(targetRect.left - rect.left, 2) +
                Math.pow(targetRect.top - rect.top, 2)
            );
            if (distance < minDistance) {
                minDistance = distance;
                bestMatch = el;
            }
        }
    });

    if (bestMatch) {
        bestMatch.focus();
        e.preventDefault();
    }

    if (e.key === 'Enter') {
        if (current.classList.contains('video-card')) {
            const id = current.dataset.id;
            const video = videos.find(v => v.id == id);
            if (video) openPlayer(video);
        } else {
            current.click();
        }
    }
});

// Close modals on escape
window.onkeydown = (e) => {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay, .player-overlay').forEach(m => m.classList.add('hidden'));
        mainVideo.pause();
    }
}
