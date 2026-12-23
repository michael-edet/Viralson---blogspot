/* Scripts that belong only to the page: posts/midnight-dreams-track */

let isPlaying = false;
const audio = document.getElementById('audioElement');
const playBtn = document.getElementById('playBtn');
const playIcon = document.getElementById('playIcon');
const playerStatus = document.getElementById('playerStatus');

function togglePlay() {
    if (!audio) return;
    if (isPlaying) {
        audio.pause();
        playIcon.className = 'fas fa-play';
        playerStatus.textContent = 'Audio paused';
        isPlaying = false;
    } else {
        audio.play().then(() => {
            playIcon.className = 'fas fa-pause';
            playerStatus.textContent = 'Streaming preview (High Fidelity)';
            isPlaying = true;
        }).catch(e => {
            playerStatus.textContent = 'Click play to start stream';
        });
    }
}
