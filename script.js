const surpriseBtn = document.getElementById("surpriseBtn");
const closeBtn = document.getElementById("closeBtn");
const surprise = document.getElementById("surprise");
const surpriseVideo = document.getElementById("surpriseVideo");
// `closeBtn` is used for both top and bottom; ensure we reference it here
const closeBtnBottom = document.getElementById("closeBtnBottom");


// Open surprise

surpriseBtn.addEventListener("click", function () {

    surprise.classList.add("active");
    if (surpriseVideo) {
        try {
            surpriseVideo.currentTime = 0;
            const p = surpriseVideo.play();
            if (p && p.catch) p.catch(() => {});
        } catch (e) {
            // ignore play errors (autoplay policies)
        }
    }

});


// Close surprise

closeBtn.addEventListener("click", function () {

    surprise.classList.remove("active");
    if (surpriseVideo) {
        surpriseVideo.pause();
        surpriseVideo.currentTime = 0;
    }

});

if (closeBtnBottom) {
    closeBtnBottom.addEventListener("click", function () {
        surprise.classList.remove("active");
        if (surpriseVideo) {
            surpriseVideo.pause();
            surpriseVideo.currentTime = 0;
        }
    });
}


// Close when clicking outside the box

surprise.addEventListener("click", function (event) {

    if (event.target === surprise) {

        surprise.classList.remove("active");
        if (surpriseVideo) {
            surpriseVideo.pause();
            surpriseVideo.currentTime = 0;
        }

    }

});
