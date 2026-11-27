/*
"""""
Discover Tainan 景點頁程式
Discover Tainan – sights page

1. 依分類篩選景點卡片         filter the sight cards by category
2. 點照片放大（<dialog>）     lightbox – show a bigger photo in a <dialog>
"""""
*/

/*
"""""
1. 分類篩選
   Category filter
"""""
*/
const filterBar = document.querySelector(".filter-bar");
const filterButtons = document.querySelectorAll(".filter-bar button");
const sightCards = document.querySelectorAll("#sight-list .card");
const filterStatus = document.getElementById("filter-status");

// 沒有 JavaScript 時按鈕沒用，所以在這裡才顯示出來
// the buttons are useless without JavaScript, so they are shown only now
filterBar.hidden = false;

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const category = button.dataset.filter;   // 讀 data-filter 屬性 / read data-filter
        let visibleCount = 0;

        // 標記被按下的按鈕 / mark the pressed button
        filterButtons.forEach((b) => b.setAttribute("aria-pressed", b === button));

        // 分類符合就顯示，不符合就隱藏 / show matching cards, hide the others
        sightCards.forEach((card) => {
            const match = category === "all" || card.dataset.category === category;
            card.hidden = !match;
            if (match) {
                visibleCount++;
            }
        });

        // 告訴螢幕閱讀器結果 / tell screen reader users what happened
        filterStatus.textContent = visibleCount + " sights shown.";
    });
});


/*
"""""
2. 放大照片的視窗
   Lightbox
"""""
*/
const lightbox = document.getElementById("lightbox");
const lightboxImg = lightbox.querySelector("img");
const lightboxText = lightbox.querySelector("p");
const closeButton = lightbox.querySelector(".lightbox-close");

document.querySelectorAll(".card-img button").forEach((button) => {
    const img = button.querySelector("img");
    button.setAttribute("aria-label", "Enlarge photo: " + img.alt);

    button.addEventListener("click", () => {
        // 把卡片的照片複製到視窗裡 / copy the card photo into the dialog
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        // 說明文字 = 卡片的標題 / caption = heading of the card
        lightboxText.textContent = button.closest(".card").querySelector("h3").textContent;
        lightbox.showModal();          // 按 Esc 會自動關閉 / Esc closes it automatically
    });
});

closeButton.addEventListener("click", () => lightbox.close());

// 點照片外面的暗色區域也會關閉 / clicking the dark backdrop also closes it
lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
        lightbox.close();
    }
});
