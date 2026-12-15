(function () {
    const hourTensEl = document.getElementById("hour-tens");
    const hourOnesEl = document.getElementById("hour-ones");
    const minTensEl = document.getElementById("min-tens");
    const minOnesEl = document.getElementById("min-ones");
    const secTensEl = document.getElementById("sec-tens");
    const secOnesEl = document.getElementById("sec-ones");
    const greetingEl = document.getElementById("greeting-text");

    function setDigitImage(imgEl, digit, unitLabel) {
        const src = `images/0${digit}.gif`;
        if (imgEl.getAttribute("src") !== src) {
            imgEl.setAttribute("src", src);
        }
        imgEl.setAttribute("alt", `${unitLabel}: ${digit}`);
    }

    function getGreetingByHour(hour) {
        if (hour < 12) {
            return "Chào buổi sáng";
        }
        if (hour <= 17) {
            return "Chào buổi chiều";
        }
        return "Chào buổi tối";
    }

    function updateClock() {
        const now = new Date();
        const hours = now.getHours();
        const minutes = now.getMinutes();
        const seconds = now.getSeconds();

        setDigitImage(hourTensEl, Math.floor(hours / 10), "Giờ hàng chục");
        setDigitImage(hourOnesEl, hours % 10, "Giờ hàng đơn vị");

        setDigitImage(minTensEl, Math.floor(minutes / 10), "Phút hàng chục");
        setDigitImage(minOnesEl, minutes % 10, "Phút hàng đơn vị");

        setDigitImage(secTensEl, Math.floor(seconds / 10), "Giây hàng chục");
        setDigitImage(secOnesEl, seconds % 10, "Giây hàng đơn vị");

        greetingEl.textContent = getGreetingByHour(hours);
    }

    updateClock();
    setInterval(updateClock, 1000);
})();
