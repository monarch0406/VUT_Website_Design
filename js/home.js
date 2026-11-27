/*
"""""
Discover Tainan 首頁程式
Discover Tainan – home page

1. 大圖輪播                  photo slideshow in the hero section
2. 鹽水蜂炮倒數計時           countdown to the Yanshui Beehive Fireworks

用 defer 載入，所以執行時 HTML 已經讀完了
Loaded with defer, so the HTML is already parsed when this runs
"""""
*/

/*
"""""
1. 輪播
   Slideshow
"""""
*/
const slides = document.querySelectorAll(".hero-slide");      // 所有照片 / all slides
const controls = document.querySelector(".hero-controls");    // 小圓點的容器 / dot container
const hero = document.querySelector(".hero");
let current = 0;      // 目前顯示第幾張 / index of the visible slide
let timer = null;     // 自動播放的計時器 / autoplay timer

/* 顯示第 index 張照片，並更新小圓點
   show slide number "index" and update the dots */
function showSlide(index) {
    slides[current].classList.remove("is-active");
    controls.children[current].removeAttribute("aria-current");

    // 超過最後一張就回到第一張 / wrap around after the last slide
    current = (index + slides.length) % slides.length;

    slides[current].classList.add("is-active");
    controls.children[current].setAttribute("aria-current", "true");
}

/* 每 6 秒換下一張 / next slide every 6 seconds */
function startAutoplay() {
    timer = setInterval(() => showSlide(current + 1), 6000);
}

function stopAutoplay() {
    clearInterval(timer);
}

if (slides.length > 1 && controls) {
    // 每張照片做一個小圓點按鈕 / create one dot button for every slide
    slides.forEach((slide, i) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.setAttribute("aria-label", "Photo " + (i + 1) + ": " + slide.querySelector("figcaption").textContent);
        dot.addEventListener("click", () => {
            showSlide(i);
            stopAutoplay();     // 點了之後重新計時 / restart the timer after a click
            startAutoplay();
        });
        controls.appendChild(dot);
    });
    controls.children[0].setAttribute("aria-current", "true");

    // 滑鼠停在照片上時暫停 / pause while the mouse is over the photos
    hero.addEventListener("mouseenter", stopAutoplay);
    hero.addEventListener("mouseleave", startAutoplay);

    // 使用者設定「減少動態效果」就不自動播放
    // no autoplay for users who prefer reduced motion
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        startAutoplay();
    }
}


/*
"""""
2. 倒數計時：日期寫在 HTML 的 data-date 屬性裡
   Countdown: the date is stored in the data-date attribute in HTML
"""""
*/
const countdown = document.getElementById("countdown");

if (countdown) {
    const festival = new Date(countdown.dataset.date);
    const msPerDay = 1000 * 60 * 60 * 24;                       // 一天的毫秒數 / ms in one day
    const daysLeft = Math.ceil((festival - new Date()) / msPerDay);

    // 活動還沒到才顯示倒數 / show the countdown only before the festival
    if (daysLeft > 0) {
        countdown.innerHTML = "Only <strong>" + daysLeft + "</strong> days left until the next festival " +
            "(<time datetime=\"2027-02-20\">20 February 2027</time>).";
    }
}
