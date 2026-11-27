/*
"""""
Discover Tainan 聯絡頁程式
Discover Tainan – contact page

1. 旅客服務中心「營業中 / 已關閉」（依台南時間）   "Open now / Closed" label (Tainan time)
2. 聯絡表單檢查                                 validation of the contact form
"""""
*/

/*
"""""
1. 現在有沒有營業？
   Open now?
"""""
*/

/* 台南現在時間換算成「午夜後幾分鐘」，例如 9:30 → 570
   current time in Tainan as minutes after midnight, e.g. 9:30 → 570 */
function tainanMinutesNow() {
    const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Taipei",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23"
    }).format(new Date());                  // 例如 / e.g. "14:05"

    const [h, m] = parts.split(":").map(Number);
    return h * 60 + m;
}

/* "09:00" → 540 */
function toMinutes(text) {
    const [h, m] = text.split(":").map(Number);
    return h * 60 + m;
}

/* 營業時間寫在 HTML 的 data-open / data-close 屬性
   opening hours are stored in the data-open / data-close attributes */
function updateOpenStatus() {
    const now = tainanMinutesNow();

    document.querySelectorAll(".address-card").forEach((card) => {
        const label = card.querySelector(".open-status");
        const isOpen = now >= toMinutes(card.dataset.open) && now < toMinutes(card.dataset.close);

        label.textContent = isOpen ? "Open now" : "Closed now";
        label.classList.toggle("is-open", isOpen);      // 綠色 / green
        label.classList.toggle("is-closed", !isOpen);   // 紅色 / red
    });
}

updateOpenStatus();
setInterval(updateOpenStatus, 60000);      // 每分鐘檢查一次 / check again every minute


/*
"""""
2. 表單檢查
   Form validation
"""""
*/
const form = document.getElementById("contact-form");
const successBox = document.getElementById("form-success");

/* 顯示或隱藏某個欄位下面的錯誤訊息
   show or hide the error message under one field */
function setError(field, message) {
    const errorElement = document.getElementById(field.id + "-error");

    if (message) {
        field.setAttribute("aria-invalid", "true");     // CSS 會變紅色 / CSS turns it red
        errorElement.textContent = message;
        errorElement.hidden = false;
    } else {
        field.removeAttribute("aria-invalid");
        errorElement.textContent = "";
        errorElement.hidden = true;
    }
}

/* 檢查一個欄位，正確回傳 true / check one field, returns true when valid */
function validateField(field) {
    const value = field.value.trim();

    // 不能空白 / must not be empty
    if (value === "") {
        setError(field, "Please fill in this field.");
        return false;
    }
    // Email 格式：xxx@xxx.xxx / e-mail format
    if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        setError(field, "Please enter a valid e-mail address, e.g. name@example.com.");
        return false;
    }
    // 訊息至少 10 個字 / message at least 10 characters
    if (field.id === "message" && value.length < 10) {
        setError(field, "The message is too short (at least 10 characters).");
        return false;
    }

    setError(field, "");
    return true;
}

const requiredFields = form.querySelectorAll("[required]");

// 離開欄位時馬上檢查 / check a field when the user leaves it
requiredFields.forEach((field) => {
    field.addEventListener("blur", () => validateField(field));
});

form.addEventListener("submit", (event) => {
    event.preventDefault();                 // 示範用，不真的送出（講義 p09）/ demo form, not sent

    // 檢查全部欄位，記住第一個錯的 / check all fields, remember the first wrong one
    let firstInvalid = null;
    requiredFields.forEach((field) => {
        if (!validateField(field) && !firstInvalid) {
            firstInvalid = field;
        }
    });

    // 有錯：游標移到第一個錯的欄位 / errors: move focus to the first wrong field
    if (firstInvalid) {
        successBox.hidden = true;
        firstInvalid.focus();
        return;
    }

    // 全部正確：顯示感謝訊息並清空表單 / all correct: thank-you message, clear the form
    const name = document.getElementById("name").value.trim();
    successBox.textContent = "Thank you, " + name + "! Your message has been received. We will reply within two working days.";
    successBox.hidden = false;
    form.reset();
});
