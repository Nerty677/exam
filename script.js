var menuBtn = document.querySelector(".menu-btn");
var nav = document.querySelector(".nav");

if (menuBtn && nav) {
    menuBtn.onclick = function () {
        if (nav.className.indexOf("open") !== -1) {
            nav.className = nav.className.replace(" open", "");
        } else {
            nav.className = nav.className + " open";
        }
    };
}

var filterBtns = document.querySelectorAll(".filter-btn");
var cards = document.querySelectorAll(".car-card");

for (var i = 0; i < filterBtns.length; i++) {
    filterBtns[i].onclick = function () {
        var category = this.getAttribute("data-filter");

        for (var j = 0; j < filterBtns.length; j++) {
            filterBtns[j].className = filterBtns[j].className.replace(" active", "");
        }
        this.className = this.className + " active";

        for (var k = 0; k < cards.length; k++) {
            var cardCategory = cards[k].getAttribute("data-category");

            if (category === "all" || cardCategory === category) {
                cards[k].className = cards[k].className.replace(" hide", "");
            } else {
                if (cards[k].className.indexOf(" hide") === -1) {
                    cards[k].className = cards[k].className + " hide";
                }
            }
        }
    };
}