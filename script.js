
// ===================================
// 1. MUSIC PLAYLIST
// ===================================

const playlist = [

    {
        title: "Golden Hour",
        artist: "Artist One",
        src: "assets/songs/song1.mp3"
    },

    {
        title: "Dream Music",
        artist: "Artist Two",
        src: "assets/songs/song2.mp3"
    },

    {
        title: "Relaxing Vibes",
        artist: "Artist Three",
        src: "assets/songs/song3.mp3"
    }

];


// ===================================
// 2. HTML ELEMENTS
// ===================================

const audio = document.getElementById("audio");

const playBtn = document.getElementById("play-btn");

const nextBtn = document.getElementById("next-btn");

const progress = document.getElementById("progress");

const songTitle = document.getElementById("song-title");

const artistName = document.getElementById("artist-name");

const currentTime = document.getElementById("current-time");

const duration = document.getElementById("duration");

const status = document.getElementById("status");


// ===================================
// 3. VARIABLES
// ===================================

let shuffledPlaylist = [];

let currentIndex = 0;

let isSeeking = false;


// ===================================
// 4. SHUFFLE PLAYLIST
// ===================================

function shufflePlaylist() {

    shuffledPlaylist = [...playlist];

    for (
        let i = shuffledPlaylist.length - 1;
        i > 0;
        i--
    ) {

        let j = Math.floor(
            Math.random() * (i + 1)
        );

        [
            shuffledPlaylist[i],
            shuffledPlaylist[j]
        ] = [
            shuffledPlaylist[j],
            shuffledPlaylist[i]
        ];

    }

    currentIndex = 0;

}


// ===================================
// 5. FORMAT SONG TIME
// ===================================

function formatTime(seconds) {

    if (!Number.isFinite(seconds)) {
        return "0:00";
    }

    const minutes = Math.floor(seconds / 60);

    const secs = Math.floor(seconds % 60);

    return minutes + ":" + String(secs).padStart(2, "0");

}


// ===================================
// 6. PLAY SONG
// ===================================

async function playSong(song) {

    audio.pause();

    audio.src = song.src;

    audio.load();

    songTitle.innerText = song.title;

    artistName.innerText = song.artist;

    progress.value = 0;

    currentTime.innerText = "0:00";

    duration.innerText = "0:00";

    try {

        await audio.play();

        playBtn.innerText = "Ⅱ";

        status.innerText = "Now Playing";

        return true;

    } catch (error) {

        playBtn.innerText = "▶";

        status.innerText = "Unable to play this song";

        return false;

    }

}


// ===================================
// 7. NEXT RANDOM SONG
// ===================================

async function playNext() {

    if (playlist.length === 0) {

        status.innerText = "Please add songs first";

        return;

    }

    // All songs finished?
    if (currentIndex >= shuffledPlaylist.length) {

        shufflePlaylist();

    }

    // Try remaining songs if a file fails
    while (currentIndex < shuffledPlaylist.length) {

        const song = shuffledPlaylist[currentIndex];

        currentIndex++;

        const success = await playSong(song);

        if (success) {
            return;
        }

    }

    // Start a fresh shuffle cycle
    shufflePlaylist();

    status.innerText = "No playable songs. Check your files.";

}


// ===================================
// 8. PLAY / PAUSE BUTTON
// ===================================

playBtn.addEventListener("click", async () => {

    if (playlist.length === 0) {

        status.innerText = "Add songs to your playlist first";

        return;

    }

    if (audio.paused) {

        if (!audio.src) {

            await playNext();

        } else {

            try {

                await audio.play();

                playBtn.innerText = "Ⅱ";

                status.innerText = "Now Playing";

            } catch (error) {

                status.innerText = "Unable to resume playback";

            }

        }

    } else {

        audio.pause();

        playBtn.innerText = "▶";

        status.innerText = "Music Paused";

    }

});


// ===================================
// 9. NEXT BUTTON
// ===================================

nextBtn.addEventListener("click", () => {

    playNext();

});


// ===================================
// 10. AUTO NEXT SONG
// ===================================

audio.addEventListener("ended", () => {

    playNext();

});


// ===================================
// 11. UPDATE SONG PROGRESS
// ===================================

audio.addEventListener("timeupdate", () => {

    if (!isSeeking && audio.duration) {

        progress.value =
            (audio.currentTime / audio.duration) * 100;

    }

    currentTime.innerText =
        formatTime(audio.currentTime);

});


// ===================================
// 12. TOTAL SONG DURATION
// ===================================

audio.addEventListener("loadedmetadata", () => {

    duration.innerText =
        formatTime(audio.duration);

});


// ===================================
// 13. SEEK SONG POSITION
// ===================================

progress.addEventListener("input", () => {

    isSeeking = true;

    if (audio.duration) {

        currentTime.innerText = formatTime(
            (progress.value / 100) * audio.duration
        );

    }

});

progress.addEventListener("change", () => {

    if (audio.duration) {

        audio.currentTime =
            (progress.value / 100) * audio.duration;

    }

    isSeeking = false;

});


// ===================================
// 14. AUDIO ERROR HANDLING
// ===================================

audio.addEventListener("error", () => {

    if (audio.currentSrc) {

        status.innerText =
            "Audio file error. Check the file path.";

    }

});


// ===================================
// 15. INITIAL SETUP
// ===================================

if (playlist.length > 0) {

    shufflePlaylist();

    status.innerText =
        playlist.length + " songs ready. Press Play.";

} else {

    status.innerText =
        "Add your MP3 songs in the playlist.";

}
