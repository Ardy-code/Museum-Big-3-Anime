document.addEventListener('DOMContentLoaded', () => {
    // 1. Mengambil aset video dari HTML
    const narutoVid = document.querySelector('#naruto-vid');
    const onepieceVid = document.querySelector('#onepiece-vid');
    const bleachVid = document.querySelector('#bleach-vid');

    // 2. Mengambil elemen layar a-video yang ada di dinding
    const narutoScreen = document.querySelector('#naruto-screen');
    const onepieceScreen = document.querySelector('#onepiece-screen');
    const bleachScreen = document.querySelector('#bleach-screen');

    // Fungsi pintar untuk mendeteksi apakah video harus diputar atau dijeda
    function togglePlay(videoElement) {
        if (videoElement.paused) {
            videoElement.play();
        } else {
            videoElement.pause();
        }
    }

    // 3. Menambahkan sensor klik ke masing-masing layar
    narutoScreen.addEventListener('click', () => {
        togglePlay(narutoVid);
    });

    onepieceScreen.addEventListener('click', () => {
        togglePlay(onepieceVid);
    });

    bleachScreen.addEventListener('click', () => {
        togglePlay(bleachVid);
    });
});