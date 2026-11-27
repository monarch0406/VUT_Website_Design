/*
"""""
Discover Tainan 活動頁程式
Discover Tainan – events page

1. 活動資料（作業用的虛構活動）   event data (imaginary events)
2. 用 DOM 方法產生月曆           monthly calendar built with DOM methods
3. 顯示選取日期的活動            events of the selected day
4. 近期活動清單                  list of upcoming events
"""""
*/

/*
"""""
1. 活動資料
   Event data
   start / end 的格式是 "年-月-日"，end 可以省略（只有一天的活動）
   start / end are "YYYY-MM-DD", end is optional (one-day events)
"""""
*/
const events = [
    { start: "2026-11-28", end: "2026-11-29", title: "Anping Sunset Food Market", place: "Anping Harbour", text: "Local snacks and live music by the sea." },
    { start: "2026-12-01", end: "2027-01-04", title: "Canal Christmas Lights", place: "Tainan Canal", text: "Light boats every evening 18:00 – 22:00." },
    { start: "2026-12-05", title: "Old Town Cycling Tour", place: "Start: Chihkan Tower", text: "A free guided ride to 10 historic sites. Bikes provided." },
    { start: "2026-12-12", title: "Evening Concert in the Confucius Temple", place: "Confucius Temple", text: "Traditional Chinese music under the old banyan trees." },
    { start: "2026-12-19", end: "2026-12-20", title: "Hayashi Design Market", place: "Hayashi Department Store", text: "Young local designers sell their products on the rooftop." },
    { start: "2026-12-31", title: "New Year's Eve Concert", place: "Anping Fort Square", text: "Concert and countdown with fireworks over the harbour." },
    { start: "2027-01-01", title: "First Sunrise Walk", place: "Sicao, Taijiang National Park", text: "Watch the first sunrise of the year above the lagoon." },
    { start: "2027-02-06", end: "2027-02-09", title: "Lunar New Year", place: "Temples all over the city", text: "Temples are full of visitors praying for good luck. Some shops are closed." },
    { start: "2027-02-13", end: "2027-03-07", title: "Yuejin Harbour Lantern Show", place: "Yanshui District", text: "Large light installations along the water." },
    { start: "2027-02-20", title: "Lantern Festival & Beehive Fireworks", place: "Yanshui District", text: "The famous 'rocket rain' – helmet and protective clothes required." },
    { start: "2027-03-27", title: "Spring Temple Parade", place: "Old town", text: "Gods are carried through the streets with drums and firecrackers." }
];


/*
"""""
小工具函式
Helper functions
"""""
*/

/* "2026-12-05" → 當地午夜的 Date 物件（避免時區造成日期差一天）
   "2026-12-05" → Date object at local midnight (avoids time zone problems) */
function parseDate(text) {
    const [y, m, d] = text.split("-").map(Number);
    return new Date(y, m - 1, d);        // 月份從 0 開始 / months start at 0
}

/* Date 物件 → "2026-12-05" / Date object → "2026-12-05" */
function toKey(date) {
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return date.getFullYear() + "-" + m + "-" + d;
}

/* Date 物件 → "5 December 2026" */
function formatDate(date) {
    return date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

/* 找出某一天有哪些活動 / all events taking place on the given day */
function eventsOn(date) {
    return events.filter((ev) => {
        const start = parseDate(ev.start);
        const end = ev.end ? parseDate(ev.end) : start;
        return date >= start && date <= end;
    });
}

/* 建立活動清單的一個 <li> / build one <li> for the event lists */
function createEventItem(ev) {
    const li = document.createElement("li");

    const title = document.createElement("h4");
    title.textContent = ev.title;

    const when = document.createElement("p");
    when.className = "event-date";
    when.textContent = formatDate(parseDate(ev.start)) +
        (ev.end ? " – " + formatDate(parseDate(ev.end)) : "") + " · " + ev.place;

    const text = document.createElement("p");
    text.textContent = ev.text;

    li.append(title, when, text);
    return li;
}


/*
"""""
2. 月曆
   Calendar
"""""
*/
const grid = document.getElementById("calendar-grid");
const monthTitle = document.getElementById("month-title");
const dayTitle = document.getElementById("day-title");
const dayList = document.getElementById("day-list");

const today = new Date();
today.setHours(0, 0, 0, 0);              // 只比日期，不比時間 / compare dates only

let shownYear = today.getFullYear();     // 目前顯示的年 / year shown
let shownMonth = today.getMonth();       // 目前顯示的月（0 = 一月）/ month shown (0 = January)
let selectedKey = toKey(today);          // 被選取的日期 / selected day

function renderCalendar() {
    grid.innerHTML = "";                 // 先清空 / clear the old calendar

    const firstDay = new Date(shownYear, shownMonth, 1);
    monthTitle.textContent = firstDay.toLocaleDateString("en-GB", { month: "long", year: "numeric" });

    // 星期的名稱，一週從星期一開始 / day names, the week starts on Monday
    ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].forEach((name) => {
        const cell = document.createElement("div");
        cell.className = "weekday";
        cell.textContent = name;
        grid.appendChild(cell);
    });

    // 1 號之前的空格（getDay()：0 = 星期日）
    // empty cells before the 1st day (getDay(): 0 = Sunday)
    const emptyCells = (firstDay.getDay() + 6) % 7;
    for (let i = 0; i < emptyCells; i++) {
        grid.appendChild(document.createElement("div"));
    }

    // 這個月有幾天（下個月的第 0 天 = 這個月最後一天）
    // days in this month (day 0 of next month = last day of this month)
    const daysInMonth = new Date(shownYear, shownMonth + 1, 0).getDate();

    // 每一天做一個按鈕 / one button for every day
    for (let d = 1; d <= daysInMonth; d++) {
        const date = new Date(shownYear, shownMonth, d);
        const key = toKey(date);
        const dayEvents = eventsOn(date);

        const button = document.createElement("button");
        button.type = "button";
        button.className = "day";
        button.textContent = d;
        button.setAttribute("aria-pressed", key === selectedKey);

        // 給螢幕閱讀器的完整說明 / full description for screen readers
        let label = formatDate(date);
        if (dayEvents.length > 0) {
            button.classList.add("has-event");      // CSS 會加小紅點 / CSS adds a red dot
            label += ", " + dayEvents.length + (dayEvents.length === 1 ? " event" : " events");
        }
        button.setAttribute("aria-label", label);

        if (key === toKey(today)) {
            button.classList.add("is-today");
        }

        // 點某一天：重畫月曆並顯示那天的活動
        // click a day: redraw the calendar and show that day's events
        button.addEventListener("click", () => {
            selectedKey = key;
            renderCalendar();
            showDay(date);
        });

        grid.appendChild(button);
    }
}


/*
"""""
3. 顯示選取日期的活動
   Events of the selected day
"""""
*/
function showDay(date) {
    const dayEvents = eventsOn(date);
    dayTitle.textContent = "Events on " + formatDate(date);
    dayList.innerHTML = "";

    if (dayEvents.length === 0) {
        const li = document.createElement("li");
        li.textContent = "No events on this day – a good day to explore the sights!";
        dayList.appendChild(li);
        return;
    }

    dayEvents.forEach((ev) => dayList.appendChild(createEventItem(ev)));
}


/* 上一個月 / 下一個月按鈕 / previous / next month buttons */
document.getElementById("prev-month").addEventListener("click", () => {
    shownMonth--;
    if (shownMonth < 0) {          // 一月再往前 = 去年十二月 / before January = last December
        shownMonth = 11;
        shownYear--;
    }
    renderCalendar();
});

document.getElementById("next-month").addEventListener("click", () => {
    shownMonth++;
    if (shownMonth > 11) {         // 十二月再往後 = 明年一月 / after December = next January
        shownMonth = 0;
        shownYear++;
    }
    renderCalendar();
});

// 一開始顯示這個月和今天的活動 / start with this month and today's events
renderCalendar();
showDay(today);


/*
"""""
4. 近期活動（還沒結束的，依日期排序，最多 6 個）
   Upcoming events (not finished yet, sorted by date, max. 6)
"""""
*/
const upcomingList = document.getElementById("upcoming-list");
upcomingList.innerHTML = "";       // 清掉 HTML 裡的備用清單 / remove the HTML fallback list

events
    .filter((ev) => parseDate(ev.end || ev.start) >= today)
    .sort((a, b) => parseDate(a.start) - parseDate(b.start))
    .slice(0, 6)
    .forEach((ev) => upcomingList.appendChild(createEventItem(ev)));
