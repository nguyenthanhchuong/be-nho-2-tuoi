// ---------- Confetti ----------
(function spawnConfetti() {
  const layer = document.getElementById('confetti-layer');
  const colors = ['#ff6fa5', '#ffa53e', '#ffd93d', '#4ecdc4', '#a06bff'];
  const count = 30;
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = Math.random() * 100 + 'vw';
    piece.style.background = colors[i % colors.length];
    piece.style.animationDuration = (6 + Math.random() * 6) + 's';
    piece.style.animationDelay = (Math.random() * 8) + 's';
    piece.style.transform = 'rotate(' + Math.floor(Math.random() * 360) + 'deg)';
    layer.appendChild(piece);
  }
})();

// ---------- Countdown ----------
const PARTY_DATE = new Date('2026-08-21T17:30:00+07:00');

function pad(n) { return String(n).padStart(2, '0'); }

function tickCountdown() {
  const diff = PARTY_DATE - new Date();
  const statusEl = document.getElementById('countdown-status');

  if (diff <= 0) {
    ['cd-d', 'cd-h', 'cd-m', 'cd-s'].forEach(id => document.getElementById(id).textContent = '00');
    statusEl.textContent = 'Chúc mừng sinh nhật bé Nho! 🎉';
    return;
  }

  const totalSec = Math.floor(diff / 1000);
  document.getElementById('cd-d').textContent = pad(Math.floor(totalSec / 86400));
  document.getElementById('cd-h').textContent = pad(Math.floor((totalSec % 86400) / 3600));
  document.getElementById('cd-m').textContent = pad(Math.floor((totalSec % 3600) / 60));
  document.getElementById('cd-s').textContent = pad(totalSec % 60);
  statusEl.textContent = '';
}
tickCountdown();
setInterval(tickCountdown, 1000);

// ---------- Nhạc nền: 아기상어의 생일 (Baby Shark's Birthday - Pinkfong), phát qua YouTube ----------
const BACKGROUND_SONG_VIDEO_ID = 'Gb1NJuRNb6I';
let ytPlayer = null;
let musicPlaying = false;
let removeAutoplayFallback = null;

function updateMusicButton() {
  const btn = document.getElementById('music-toggle');
  if (btn) btn.classList.toggle('playing', musicPlaying);
}

function createYouTubePlayer() {
  if (ytPlayer) return;
  ytPlayer = new YT.Player('yt-player', {
    height: '1',
    width: '1',
    videoId: BACKGROUND_SONG_VIDEO_ID,
    playerVars: {
      autoplay: 1,
      controls: 0,
      loop: 1,
      playlist: BACKGROUND_SONG_VIDEO_ID,
    },
    events: {
      onReady: (e) => {
        const btn = document.getElementById('music-toggle');
        if (btn) btn.disabled = false;
        e.target.playVideo();
      },
      onStateChange: (e) => {
        musicPlaying = e.data === YT.PlayerState.PLAYING;
        updateMusicButton();
        if (musicPlaying && removeAutoplayFallback) removeAutoplayFallback();
      },
    },
  });
}

// Thư viện YouTube gọi hàm này khi tải xong...
window.onYouTubeIframeAPIReady = createYouTubePlayer;

// ...nhưng nếu thư viện đã tải xong TRƯỚC khi file này chạy thì lệnh gọi đó
// đã trôi qua mất, hàm trên sẽ không bao giờ được gọi. Khi đó tự khởi tạo luôn.
if (window.YT && window.YT.Player) createYouTubePlayer();

// Nhiều trình duyệt (đặc biệt trên điện thoại) chặn tự động phát âm thanh
// cho tới khi người dùng chạm/nhấn vào trang — nếu autoplay bị chặn,
// nhạc sẽ tự phát ngay ở lần chạm/click/cuộn đầu tiên.
(function setupAutoplayFallback() {
  const events = ['click', 'touchstart', 'keydown', 'scroll'];
  const handler = () => { if (ytPlayer && !musicPlaying) ytPlayer.playVideo(); };
  events.forEach(evt => document.addEventListener(evt, handler, { passive: true }));
  removeAutoplayFallback = () => events.forEach(evt => document.removeEventListener(evt, handler));
})();

const musicBtn = document.getElementById('music-toggle');
if (musicBtn) {
  musicBtn.addEventListener('click', () => {
    if (!ytPlayer) return;
    if (musicPlaying) {
      ytPlayer.pauseVideo();
    } else {
      ytPlayer.playVideo();
    }
  });
}

// ---------- Reveal on scroll ----------
(function initScrollReveal() {
  const targets = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    targets.forEach(t => t.classList.add('visible'));
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  targets.forEach(t => observer.observe(t));
})();
