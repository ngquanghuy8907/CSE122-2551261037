(function () {
    const form = document.getElementById("calendar-form");
    const inputDay = document.getElementById("input-day");
    const inputMonth = document.getElementById("input-month");
    const inputYear = document.getElementById("input-year");

    const displayYear = document.getElementById("display-year");
    const displayMonth = document.getElementById("display-month");
    const displayDay = document.getElementById("display-day");
    const displayWeekday = document.getElementById("display-weekday");
    const greetingText = document.getElementById("greeting-text");
    const formError = document.getElementById("form-error");

    const INTEGER_PATTERN = /^\d+$/;
    const weekdayFormatter = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

    function getGreetingByHour(hour) {
        if (hour < 12) {
            return "Chào buổi sáng!";
        }
        if (hour <= 17) {
            return "Chào buổi chiều!";
        }
        return "Chào buổi tối!";
    }

    function updateGreeting() {
        greetingText.textContent = getGreetingByHour(new Date().getHours());
    }

    function formatWeekday(dateObj) {
        const raw = weekdayFormatter.format(dateObj);
        return raw.charAt(0).toUpperCase() + raw.slice(1);
    }

    function renderCalendar(day, month, year) {
        const dateObj = new Date(year, month - 1, day);
        dateObj.setFullYear(year);

        displayYear.textContent = String(year);
        displayMonth.textContent = `Tháng ${month}`;
        displayDay.textContent = String(day);
        displayWeekday.textContent = formatWeekday(dateObj);
    }

    function parseStrictInt(rawValue) {
        const trimmed = rawValue.trim();
        if (!INTEGER_PATTERN.test(trimmed)) {
            return Number.NaN;
        }
        return Number(trimmed);
    }

    function isValidCalendarDate(day, month, year) {
        if (!Number.isInteger(day) || !Number.isInteger(month) || !Number.isInteger(year)) {
            return false;
        }
        if (year < 1 || year > 9999 || month < 1 || month > 12 || day < 1 || day > 31) {
            return false;
        }
        const dateObj = new Date(year, month - 1, day);
        dateObj.setFullYear(year);
        return (
            dateObj.getFullYear() === year &&
            dateObj.getMonth() === month - 1 &&
            dateObj.getDate() === day
        );
    }

    function setInputsAriaInvalid(isInvalid) {
        const value = isInvalid ? "true" : "false";
        inputDay.setAttribute("aria-invalid", value);
        inputMonth.setAttribute("aria-invalid", value);
        inputYear.setAttribute("aria-invalid", value);
    }

    function showError(message) {
        formError.textContent = message;
        formError.hidden = false;
        setInputsAriaInvalid(true);
    }

    function clearError() {
        formError.textContent = "";
        formError.hidden = true;
        setInputsAriaInvalid(false);
    }

    function init() {
        const now = new Date();
        updateGreeting();
        setInterval(updateGreeting, 60000);

        const todayDay = now.getDate();
        const todayMonth = now.getMonth() + 1;
        const todayYear = now.getFullYear();

        inputDay.value = todayDay;
        inputMonth.value = todayMonth;
        inputYear.value = todayYear;
        setInputsAriaInvalid(false);

        renderCalendar(todayDay, todayMonth, todayYear);

        form.addEventListener("submit", function (event) {
            event.preventDefault();

            const day = parseStrictInt(inputDay.value);
            const month = parseStrictInt(inputMonth.value);
            const year = parseStrictInt(inputYear.value);

            if (!isValidCalendarDate(day, month, year)) {
                showError("Ngày, tháng hoặc năm không hợp lệ. Vui lòng nhập số nguyên hợp lệ!");
                return;
            }

            clearError();
            renderCalendar(day, month, year);
        });
    }

    document.addEventListener("DOMContentLoaded", init);
})();
