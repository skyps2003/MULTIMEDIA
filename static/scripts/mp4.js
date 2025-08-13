  // Variables globales
        const videos = [
            { title: 'Video 1', src: '../static/mp4/video1.mp4' },
            { title: 'Video 2', src: '../static/mp4/video2.mp4' },
            { title: 'Video 3', src: '../static/mp4/video3.mp4' }
        ];
        let currentVideoIndex = 0;
        let isPlaying = false;
        let isShuffle = false;
        let isRepeat = false;
        
        // Elementos del DOM
        const videoPlayer = document.getElementById('video-player');
        const videoElement = document.getElementById('video');
        const playPauseBtn = document.getElementById('playPauseBtn');
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const rewindBtn = document.getElementById('rewindBtn');
        const forwardBtn = document.getElementById('forwardBtn');
        const shuffleBtn = document.getElementById('shuffleBtn');
        const repeatBtn = document.getElementById('repeatBtn');
        
        // Funciones
        function openVideoPlayer(videoSrc, title) {
            currentVideoIndex = videos.findIndex(v => v.src === videoSrc);
            videoElement.src = videoSrc;
            videoPlayer.style.display = 'flex';
            videoElement.play().catch(e => console.error("Error al reproducir:", e));
            isPlaying = true;
            updatePlayPauseButton();
        }
        
        function closeVideoPlayer() {
            videoElement.pause();
            videoPlayer.style.display = 'none';
            isPlaying = false;
            updatePlayPauseButton();
        }
        
        function togglePlay() {
            if (videoElement.paused) {
                videoElement.play().catch(e => console.error("Error al reproducir:", e));
            } else {
                videoElement.pause();
            }
        }
        
        function updatePlayPauseButton() {
            const icon = videoElement.paused ? 'play' : 'pause';
            playPauseBtn.innerHTML = `<i class="fa fa-${icon}"></i>`;
        }
        
        function prevVideo() {
            if (videoElement.currentTime > 3) {
                videoElement.currentTime = 0;
            } else {
                currentVideoIndex = (currentVideoIndex - 1 + videos.length) % videos.length;
                playVideoAtIndex(currentVideoIndex);
            }
        }
        
        function nextVideo() {
            if (isShuffle) {
                currentVideoIndex = Math.floor(Math.random() * videos.length);
            } else {
                currentVideoIndex = (currentVideoIndex + 1) % videos.length;
            }
            playVideoAtIndex(currentVideoIndex);
        }
        
        function playVideoAtIndex(index) {
            videoElement.src = videos[index].src;
            videoElement.play().catch(e => console.error("Error al reproducir:", e));
        }
        
        function seekVideo(seconds) {
            videoElement.currentTime = Math.max(0, Math.min(
                videoElement.currentTime + seconds, 
                videoElement.duration
            ));
        }
        
        function toggleShuffle() {
            isShuffle = !isShuffle;
            shuffleBtn.classList.toggle('active', isShuffle);
        }
        
        function toggleRepeat() {
            isRepeat = !isRepeat;
            repeatBtn.classList.toggle('active', isRepeat);
        }
        
        function handleVideoEnd() {
            if (isRepeat) {
                videoElement.currentTime = 0;
                videoElement.play().catch(e => console.error("Error al reproducir:", e));
            } else {
                nextVideo();
            }
        }
        
        function handleKeyPress(e) {
            if (videoPlayer.style.display !== 'flex') return;
            
            switch (e.key) {
                case ' ':
                    togglePlay();
                    e.preventDefault();
                    break;
                case 'ArrowLeft':
                    seekVideo(-5);
                    break;
                case 'ArrowRight':
                    seekVideo(5);
                    break;
                case 'ArrowUp':
                    videoElement.volume = Math.min(videoElement.volume + 0.1, 1);
                    break;
                case 'ArrowDown':
                    videoElement.volume = Math.max(videoElement.volume - 0.1, 0);
                    break;
                case 'n':
                    nextVideo();
                    break;
                case 'p':
                    prevVideo();
                    break;
                case 'Escape':
                    closeVideoPlayer();
                    break;
            }
        }
        
        // Event listeners
        playPauseBtn.addEventListener('click', togglePlay);
        prevBtn.addEventListener('click', prevVideo);
        nextBtn.addEventListener('click', nextVideo);
        rewindBtn.addEventListener('click', () => seekVideo(-10));
        forwardBtn.addEventListener('click', () => seekVideo(10));
        shuffleBtn.addEventListener('click', toggleShuffle);
        repeatBtn.addEventListener('click', toggleRepeat);
        
        videoElement.addEventListener('ended', handleVideoEnd);
        document.addEventListener('keydown', handleKeyPress);