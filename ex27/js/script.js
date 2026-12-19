(function () {
    function init() {
        const dialogEl = document.getElementById("md");
        const titleEl = document.getElementById("mdTitle");
        const bodyEl = document.getElementById("mdBody");

        function fillDialogFromTrigger(trigger) {
            if (!trigger) {
                return;
            }
            const title = trigger.dataset.title || "Chi tiết điểm đến";
            const info = trigger.dataset.info || "";
            titleEl.textContent = title;
            bodyEl.textContent = info;
        }

        dialogEl.addEventListener("show.bs.dialog", function (event) {
            fillDialogFromTrigger(event.relatedTarget);
        });

        const detailButtons = document.querySelectorAll('[data-bs-target="#md"]');
        detailButtons.forEach(function (btn) {
            btn.addEventListener("click", function () {
                fillDialogFromTrigger(btn);
            });
        });
    }

    document.addEventListener("DOMContentLoaded", init);
})();
