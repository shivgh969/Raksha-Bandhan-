document.addEventListener("DOMContentLoaded", function () {

    /* =====================================================
       BASIC SETTINGS
    ===================================================== */

    var settings = JSON.parse(
        localStorage.getItem("rakshaSettings") || "null"
    ) || {
        sisterName: "Khushi",
        myName: "Shivam",
        welcome: "Someone secretly created a tiny digital world just for you...",
        letter:
            "Dear Khushi 💖\n\n" +
            "May you always keep smiling, keep shining and keep being wonderfully you. " +
            "Happy Raksha Bandhan! 🎀",
        photos: [],
        music: "",
        volume: 0.65
    };

    var currentPage = 1;

    var pages = document.querySelectorAll(".page");
    var progressText = document.getElementById("progressText");
    var progressBar = document.getElementById("progressBar");


    /* =====================================================
       PAGE SYSTEM
    ===================================================== */

    function showPage(number) {

        if (number < 1 || number > pages.length) {
            return;
        }

        pages.forEach(function (page) {
            page.classList.remove("active");
        });

        var target = document.querySelector(
            '.page[data-page="' + number + '"]'
        );

        if (!target) {
            return;
        }

        target.classList.add("active");

        currentPage = number;

        updateProgress();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }


    function updateProgress() {

        if (progressText) {
            progressText.textContent =
                "Surprise " + currentPage + " / " + pages.length;
        }

        if (progressBar) {

            var percentage =
                (currentPage / pages.length) * 100;

            progressBar.style.width =
                percentage + "%";
        }
    }


    /* =====================================================
       ALL NEXT BUTTONS
    ===================================================== */

    document.querySelectorAll(".nextPage").forEach(function (button) {

        button.addEventListener("click", function () {

            showPage(currentPage + 1);

        });

    });


    /* =====================================================
       QUIZ
    ===================================================== */

    document.querySelectorAll(".quiz-option").forEach(function (button) {

        button.addEventListener("click", function () {

            var card =
                button.closest(".quiz-card");

            var result =
                card
                    ? card.querySelector(".quiz-result")
                    : null;

            if (result) {

                var messages = [
                    "Hmm... interesting answer! 😂",
                    "Answer accepted! 😌",
                    "The imaginary family database has recorded this! 🚨",
                    "Very suspicious answer! 😂",
                    "Okay okay, accepted! 💖"
                ];

                result.textContent =
                    messages[
                        Math.floor(
                            Math.random() * messages.length
                        )
                    ];
            }

            var next =
                Number(button.getAttribute("data-next"));

            if (next) {

                setTimeout(function () {
                    showPage(next);
                }, 700);

            }

        });

    });


    /* =====================================================
       SECRET LETTER
    ===================================================== */

    var envelope =
        document.getElementById("envelopeButton");

    var letterContent =
        document.getElementById("letterContent");

    var letterText =
        document.getElementById("letterText");

    if (envelope) {

        envelope.addEventListener("click", function () {

            if (letterContent) {
                letterContent.classList.add("show");
            }

            if (letterText) {
                letterText.textContent =
                    settings.letter;
            }

        });

    }


    /* =====================================================
       PHOTO VIEWER
    ===================================================== */

    var photoViewer =
        document.getElementById("photoViewer");

    var photoNumber =
        document.getElementById("photoNumber");

    var photoTotal =
        document.getElementById("photoTotal");

    var photoCaption =
        document.getElementById("photoCaption");

    var photoIndex = 0;


    function loadPhoto() {

        var photos = settings.photos || [];

        if (photoTotal) {
            photoTotal.textContent =
                photos.length;
        }

        if (photos.length === 0) {

            if (photoViewer) {

                photoViewer.innerHTML =
                    '<div class="photo-placeholder">' +
                    '📸' +
                    '<small>Add photos from Admin Panel</small>' +
                    '</div>';

            }

            if (photoNumber) {
                photoNumber.textContent = "0";
            }

            return;
        }


        if (photoIndex >= photos.length) {
            photoIndex = 0;
        }


        if (photoViewer) {

            photoViewer.innerHTML = "";

            var image =
                document.createElement("img");

            image.src =
                photos[photoIndex];

            image.alt =
                "Special photo";

            image.onerror = function () {

                photoViewer.innerHTML =
                    '<div class="photo-placeholder">' +
                    '❌' +
                    '<small>Photo could not be loaded</small>' +
                    '</div>';

            };

            photoViewer.appendChild(image);
        }


        if (photoNumber) {
            photoNumber.textContent =
                photoIndex + 1;
        }

        if (photoCaption) {
            photoCaption.textContent =
                "A special photo for a special sister 💖";
        }
    }


    if (photoViewer) {

        photoViewer.addEventListener("click", function () {

            if (!settings.photos ||
                settings.photos.length === 0) {
                return;
            }

            photoIndex++;

            if (
                photoIndex >=
                settings.photos.length
            ) {
                photoIndex = 0;
            }

            loadPhoto();

        });

    }


    loadPhoto();


    /* =====================================================
       GIFTS
    ===================================================== */

    var giftMessage =
        document.getElementById("giftMessage");

    document.querySelectorAll(".gift").forEach(function (gift) {

        gift.addEventListener("click", function () {

            if (giftMessage) {

                giftMessage.textContent =
                    gift.getAttribute("data-message") ||
                    "Surprise unlocked! 🎁";

            }

        });

    });


    /* =====================================================
       MESSAGE BUBBLES
    ===================================================== */

    var bubbleMessage =
        document.getElementById("bubbleMessage");

    document
        .querySelectorAll(".message-bubbles button")
        .forEach(function (bubble) {

            bubble.addEventListener("click", function () {

                if (bubbleMessage) {

                    bubbleMessage.textContent =
                        bubble.getAttribute("data-message") ||
                        "💖 Surprise!";

                }

            });

        });


    /* =====================================================
       COMPLIMENT MACHINE
    ===================================================== */

    var complimentButton =
        document.getElementById("complimentButton");

    var complimentText =
        document.getElementById("complimentText");

    var compliments = [

        "You deserve lots of happiness! 💖",

        "Keep smiling, Khushi! 🌸",

        "You are officially a very special sister! 👑",

        "Your smile can make a day brighter. ✨",

        "Never stop being wonderfully you! 🦋",

        "Unlimited sister privileges unlocked! 😂",

        "Another reason to smile unlocked! 🎀"

    ];


    if (complimentButton) {

        complimentButton.addEventListener(
            "click",
            function () {

                if (complimentText) {

                    complimentText.textContent =
                        compliments[
                            Math.floor(
                                Math.random() *
                                compliments.length
                            )
                        ];

                }

            }
        );

    }


    /* =====================================================
       FINAL COUNTDOWN
    ===================================================== */

    var revealButton =
        document.getElementById("revealButton");

    var countdown =
        document.getElementById("countdown");

    var finalMessage =
        document.getElementById("finalMessage");

    var certificateButton =
        document.getElementById("certificateButton");


    if (revealButton) {

        revealButton.addEventListener(
            "click",
            function () {

                var number = 3;

                revealButton.disabled = true;

                if (countdown) {
                    countdown.textContent =
                        number;
                }


                var timer =
                    setInterval(function () {

                        number--;

                        if (countdown) {
                            countdown.textContent =
                                number;
                        }


                        if (number <= 0) {

                            clearInterval(timer);

                            if (countdown) {
                                countdown.textContent =
                                    "🎉";
                            }

                            if (finalMessage) {
                                finalMessage.classList.remove(
                                    "hidden"
                                );
                            }

                            if (certificateButton) {
                                certificateButton.classList.remove(
                                    "hidden"
                                );
                            }

                            makeConfetti();

                        }

                    }, 1000);

            }
        );

    }


    /* =====================================================
       CERTIFICATE BUTTON
    ===================================================== */

    if (certificateButton) {

        certificateButton.addEventListener(
            "click",
            function () {

                showPage(14);

            }
        );

    }


    /* =====================================================
       CERTIFICATE DATA
    ===================================================== */

    function updateCertificate() {

        var giver =
            document.getElementById("certificateGiver");

        var date =
            document.getElementById("certificateDate");

        if (giver) {
            giver.textContent =
                settings.myName || "Shivam";
        }

        if (date) {
            date.textContent =
                new Date().getFullYear();
        }
    }


    updateCertificate();


    /* =====================================================
       ADD DOWNLOAD BUTTON AUTOMATICALLY
    ===================================================== */

    var certificatePage =
        document.querySelector(
            '.page[data-page="15"]'
        );

    if (certificatePage) {

        var certificateButtons =
            certificatePage.querySelector(
                ".certificate-buttons"
            );

        if (certificateButtons &&
            !document.getElementById(
                "downloadCertificate"
            )) {

            var downloadButton =
                document.createElement("button");

            downloadButton.id =
                "downloadCertificate";

            downloadButton.className =
                "main-button";

            downloadButton.type =
                "button";

            downloadButton.textContent =
                "📥 DOWNLOAD CERTIFICATE";

            certificateButtons.insertBefore(
                downloadButton,
                certificateButtons.firstChild
            );

        }
    }


    /* =====================================================
       DOWNLOAD AUTOMATIC CERTIFICATE IMAGE (.PNG)
    ===================================================== */

    var downloadCertificate =
        document.getElementById(
            "downloadCertificate"
        );


    if (downloadCertificate) {

        downloadCertificate.addEventListener(
            "click",
            function () {

                downloadCertificateFile();

            }
        );

    }


    function downloadCertificateFile() {

        var certificate =
            document.querySelector(
                ".certificate"
            );

        if (!certificate) {

            alert(
                "Certificate नहीं मिला।"
            );

            return;
        }

        var btn = document.getElementById("downloadCertificate");
        var originalText = btn ? btn.textContent : "";
        if (btn) btn.textContent = "⏳ Downloading...";

        if (typeof html2canvas !== 'undefined') {
            html2canvas(certificate, {
                scale: 2,
                useCORS: true,
                backgroundColor: "#fffef9"
            }).then(function (canvas) {

                var imageURL = canvas.toDataURL("image/png");
                var link = document.createElement("a");

                link.download = (settings.sisterName || "Khushi") + "_RakshaBandhan_Certificate.png";
                link.href = imageURL;
                link.click();

                if (btn) btn.textContent = originalText;

            }).catch(function (error) {
                console.error(error);
                alert("Download failed. Please try again.");
                if (btn) btn.textContent = originalText;
            });
        } else {
            alert("Script load ho rahi hai, 2 sec baad fir click karein.");
            if (btn) btn.textContent = originalText;
        }

    }


    /* =====================================================
       REPLAY
    ===================================================== */

    var replayButton =
        document.getElementById(
            "replayButton"
        );


    if (replayButton) {

        replayButton.addEventListener(
            "click",
            function () {

                photoIndex = 0;

                loadPhoto();

                showPage(1);

            }
        );

    }


    /* =====================================================
       MUSIC
    ===================================================== */

    var music =
        document.getElementById(
            "backgroundMusic"
        );

    var musicButton =
        document.getElementById(
            "musicButton"
        );


    function loadMusic() {

        if (!music) {
            return;
        }

        if (settings.music) {

            music.src =
                settings.music;

            music.volume =
                Number(settings.volume);

            music.load();

        }

    }


    if (musicButton) {

        musicButton.addEventListener(
            "click",
            function () {

                if (!music || !settings.music) {

                    alert(
                        "Admin Panel में पहले Music URL डालें 🎵"
                    );

                    return;
                }


                if (music.paused) {

                    music.play()
                        .then(function () {

                            musicButton.textContent =
                                "🔊";

                        })
                        .catch(function () {

                            alert(
                                "Music play नहीं हो पाया। URL check करें।"
                            );

                        });

                } else {

                    music.pause();

                    musicButton.textContent =
                        "🔇";

                }

            }
        );

    }


    loadMusic();


    /* =====================================================
       ADMIN PANEL
    ===================================================== */

    var secretAdminCorner =
        document.getElementById(
            "secretAdminCorner"
        );

    var adminModal =
        document.getElementById(
            "adminModal"
        );

    var closeAdmin =
        document.getElementById(
            "closeAdmin"
        );

    var adminLogin =
        document.getElementById(
            "adminLogin"
        );

    var adminDashboard =
        document.getElementById(
            "adminDashboard"
        );

    var adminPassword =
        document.getElementById(
            "adminPassword"
        );

    var adminLoginButton =
        document.getElementById(
            "adminLoginButton"
        );


    /* CHANGE PASSWORD HERE */

    var ADMIN_PASSWORD =
        "Shivam@123";


    if (secretAdminCorner) {

        secretAdminCorner.addEventListener(
            "click",
            function () {

                if (adminModal) {
                    adminModal.classList.remove(
                        "hidden"
                    );
                }

            }
        );

    }


    if (closeAdmin) {

        closeAdmin.addEventListener(
            "click",
            function () {

                if (adminModal) {
                    adminModal.classList.add(
                        "hidden"
                    );
                }

            }
        );

    }


    if (adminLoginButton) {

        adminLoginButton.addEventListener(
            "click",
            function () {

                if (
                    adminPassword &&
                    adminPassword.value ===
                    ADMIN_PASSWORD
                ) {

                    if (adminLogin) {
                        adminLogin.classList.add(
                            "hidden"
                        );
                    }

                    if (adminDashboard) {
                        adminDashboard.classList.remove(
                            "hidden"
                        );
                    }

                    loadAdminValues();

                } else {

                    alert(
                        "Wrong password ❌"
                    );

                }

            }
        );

    }


    /* =====================================================
       ADMIN INPUTS
    ===================================================== */

    var adminSisterName =
        document.getElementById(
            "adminSisterName"
        );

    var adminMyName =
        document.getElementById(
            "adminMyName"
        );

    var adminWelcome =
        document.getElementById(
            "adminWelcome"
        );

    var adminLetter =
        document.getElementById(
            "adminLetter"
        );

    var adminPhotos =
        document.getElementById(
            "adminPhotos"
        );

    var adminMusic =
        document.getElementById(
            "adminMusic"
        );

    var adminVolume =
        document.getElementById(
            "adminVolume"
        );


    function loadAdminValues() {

        if (adminSisterName) {
            adminSisterName.value =
                settings.sisterName;
        }

        if (adminMyName) {
            adminMyName.value =
                settings.myName;
        }

        if (adminWelcome) {
            adminWelcome.value =
                settings.welcome;
        }

        if (adminLetter) {
            adminLetter.value =
                settings.letter;
        }

        if (adminPhotos) {
            adminPhotos.value =
                (settings.photos || []).join("\n");
        }

        if (adminMusic) {
            adminMusic.value =
                settings.music;
        }

        if (adminVolume) {
            adminVolume.value =
                settings.volume;
        }

    }


    /* =====================================================
       SAVE ADMIN
    ===================================================== */

    var saveAdmin =
        document.getElementById(
            "saveAdmin"
        );


    if (saveAdmin) {

        saveAdmin.addEventListener(
            "click",
            function () {

                settings.sisterName =
                    adminSisterName
                        ? adminSisterName.value.trim()
                        : "Khushi";


                settings.myName =
                    adminMyName
                        ? adminMyName.value.trim()
                        : "Shivam";


                settings.welcome =
                    adminWelcome
                        ? adminWelcome.value.trim()
                        : "";


                settings.letter =
                    adminLetter
                        ? adminLetter.value.trim()
                        : "";


                if (adminPhotos) {

                    settings.photos =
                        adminPhotos.value
                            .split("\n")
                            .map(function (url) {
                                return url.trim();
                            })
                            .filter(function (url) {
                                return url.length > 0;
                            });

                } else {

                    settings.photos = [];

                }


                settings.music =
                    adminMusic
                        ? adminMusic.value.trim()
                        : "";


                settings.volume =
                    adminVolume
                        ? Number(adminVolume.value)
                        : 0.65;


                localStorage.setItem(
                    "rakshaSettings",
                    JSON.stringify(settings)
                );


                applySettings();

                loadMusic();


                alert(
                    "Everything saved successfully! 💖"
                );

            }
        );

    }


    /* =====================================================
       RESET
    ===================================================== */

    var resetAdmin =
        document.getElementById(
            "resetAdmin"
        );


    if (resetAdmin) {

        resetAdmin.addEventListener(
            "click",
            function () {

                var confirmReset =
                    confirm(
                        "क्या आप सभी settings reset करना चाहते हैं?"
                    );


                if (!confirmReset) {
                    return;
                }


                localStorage.removeItem(
                    "rakshaSettings"
                );


                settings = {

                    sisterName: "Khushi",

                    myName: "Shivam",

                    welcome:
                        "Someone secretly created a tiny digital world just for you...",

                    letter:
                        "Dear Khushi 💖\n\n" +
                        "May you always keep smiling, keep shining and keep being wonderfully you. " +
                        "Happy Raksha Bandhan! 🎀",

                    photos: [],

                    music: "",

                    volume: 0.65

                };


                applySettings();

                loadAdminValues();

                loadMusic();


                alert(
                    "Settings reset successfully 🔄"
                );

            }
        );

    }


    /* =====================================================
       APPLY SETTINGS
    ===================================================== */

    function applySettings() {

        document
            .querySelectorAll(".sisterName")
            .forEach(function (element) {

                element.textContent =
                    settings.sisterName ||
                    "Khushi";

            });


        var heroText =
            document.querySelector(
                ".hero-text"
            );


        if (heroText) {

            heroText.textContent =
                settings.welcome ||
                "Someone secretly created a tiny digital world just for you...";

        }


        if (music) {

            music.volume =
                Number(settings.volume || 0.65);

        }


        loadPhoto();

        updateCertificate();

    }


    applySettings();

    loadAdminValues();

    updateProgress();


    /* =====================================================
       CONFETTI
    ===================================================== */

    function makeConfetti() {

        var symbols = [
            "💖",
            "🎀",
            "✨",
            "🌸",
            "🎉",
            "💫",
            "🦋"
        ];


        for (
            var i = 0;
            i < 35;
            i++
        ) {

            var item =
                document.createElement(
                    "div"
                );


            item.textContent =
                symbols[
                    Math.floor(
                        Math.random() *
                        symbols.length
                    )
                ];


            item.style.position =
                "fixed";

            item.style.left =
                Math.random() * 100 +
                "vw";

            item.style.top =
                "-30px";

            item.style.fontSize =
                (18 +
                    Math.random() * 20) +
                "px";

            item.style.zIndex =
                "10000";

            item.style.pointerEvents =
                "none";

            item.style.transition =
                "transform 3s linear, opacity 3s linear";


            document.body.appendChild(item);


            requestAnimationFrame(
                function () {

                    item.style.transform =
                        "translateY(" +
                        (window.innerHeight + 100) +
                        "px) rotate(" +
                        (Math.random() * 720) +
                        "deg)";

                    item.style.opacity =
                        "0";

                }
            );


            setTimeout(
                function () {
                    item.remove();
                },
                3200
            );

        }

    }


    console.log(
        "Raksha Bandhan website loaded successfully 💖"
    );

});
