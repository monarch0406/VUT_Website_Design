/*
"""""
Discover Tainan 共用 JavaScript（每一頁都會載入）
Discover Tainan – shared JavaScript (loaded on every page)

1. 手機版選單按鈕            mobile menu button
2. 頁尾：年份與台南現在時間    footer: current year + local time in Tainan
3. 「回到頂端」按鈕           "back to top" button
4. 捲動時讓區塊淡入           reveal sections while scrolling
"""""
*/

/*
"""""
告訴 CSS「JavaScript 可以用」：在 <html> 加上 class="js"
這行會立刻執行（main.js 放在 <head> 而且沒有 defer），
所以手機選單在畫面畫出來之前就已經收起來了。
沒有 JavaScript 的話，選單就一直是打開的，網站一樣能用。

Mark that JavaScript is available: add class="js" to <html>.
This line runs immediately (main.js is in <head> without defer),
so the mobile menu is collapsed before the page is drawn.
Without JavaScript the menu simply stays open and the site still works.
"""""
*/
document.documentElement.classList.add("js");

/* 其他程式等 HTML 讀完才執行（講義 p09：DOMContentLoaded）
   everything else waits until the HTML is parsed (lecture p09) */
document.addEventListener("DOMContentLoaded", () => {

    /*
    """""
    1. 手機版選單
       Mobile menu
    """""
    */
    const menuButton = document.querySelector(".menu-toggle");
    const mainNav = document.querySelector(".main-nav");

    if (menuButton && mainNav) {
        menuButton.addEventListener("click", () => {
            // 切換 is-open class，回傳現在是不是打開 / toggle the class, returns true when open
            const isOpen = mainNav.classList.toggle("is-open");
            // 告訴螢幕閱讀器選單狀態 / tell screen readers the menu state
            menuButton.setAttribute("aria-expanded", isOpen);
            menuButton.querySelector(".menu-label").textContent = isOpen ? "Close" : "Menu";
        });

        // 按 Esc 鍵關閉選單 / close the menu with the Escape key
        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && mainNav.classList.contains("is-open")) {
                mainNav.classList.remove("is-open");
                menuButton.setAttribute("aria-expanded", "false");
                menuButton.querySelector(".menu-label").textContent = "Menu";
                menuButton.focus();
            }
        });
    }


    /*
    """""
    2. 頁尾：今年年份 + 台南現在時間
       Footer: current year + Tainan local time
    """""
    */
    const yearElement = document.getElementById("year");
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    const clockElement = document.getElementById("tainan-time");
    if (clockElement) {
        // 用台灣時區顯示時間，不管使用者在哪個國家
        // show the time in the Taiwan time zone, wherever the user is
        const formatter = new Intl.DateTimeFormat("en-GB", {
            timeZone: "Asia/Taipei",
            weekday: "short",
            hour: "2-digit",
            minute: "2-digit"
        });

        const updateClock = () => {
            clockElement.textContent = formatter.format(new Date());
        };

        updateClock();
        setInterval(updateClock, 30000);   // 每 30 秒更新 / refresh every 30 seconds
    }


    /*
    """""
    3. 回到頂端按鈕：用 JavaScript 建立元素（講義 p09：createElement）
       Back to top button: created with JavaScript (lecture p09: createElement)
    """""
    */
    const topButton = document.createElement("button");
    topButton.className = "back-to-top";
    topButton.type = "button";
    topButton.setAttribute("aria-label", "Back to top");
    topButton.textContent = "↑";
    document.body.appendChild(topButton);

    // 往下捲超過 500px 才出現 / appears after scrolling down 500px
    window.addEventListener("scroll", () => {
        topButton.classList.toggle("is-visible", window.scrollY > 500);
    });

    topButton.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });


    /*
    """""
    4. 有 .reveal 的區塊捲動到畫面裡才淡入
       Elements with class .reveal fade in when they enter the screen
    """""
    */
    const revealItems = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        // 觀察元素有沒有出現在畫面中 / watch whether elements are on screen
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);   // 只做一次 / only once
                }
            });
        }, { threshold: 0.15 });

        revealItems.forEach((item) => observer.observe(item));
    } else {
        // 舊瀏覽器：直接全部顯示 / old browser: just show everything
        revealItems.forEach((item) => item.classList.add("is-visible"));
    }
});
