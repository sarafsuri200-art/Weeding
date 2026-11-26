function revealInvitation() {
    document.getElementById("cover").style.display = "none";

    const invitation = document.getElementById("invitation");
    invitation.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Wedding date
const weddingDate = new Date("February 12, 2027 10:30:00").getTime();

/// Open Main Wedding Invitation

function revealInvitation() {

    document.getElementById("cover").style.display = "none";

    const invitation = document.getElementById("invitation");

    invitation.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// Pull to Reveal Animation

const revealCover = document.getElementById("revealCover");
const goldHandle = document.getElementById("goldHandle");

let startY = 0;
let currentY = 0;
let dragging = false;

goldHandle.addEventListener("pointerdown", function(event) {

    if (revealCover.classList.contains("revealed")) return;

    dragging = true;
    startY = event.clientY;
    currentY = 0;

    revealCover.style.transition = "none";

    goldHandle.setPointerCapture(event.pointerId);

});


goldHandle.addEventListener("pointermove", function(event) {

    if (!dragging) return;

    currentY = Math.max(0, event.clientY - startY);

    const maxDistance = revealCover.offsetHeight;

    const movement = Math.min(currentY, maxDistance);

    revealCover.style.transform =
        `translateY(${movement}px)`;

});


function finishReveal() {

    if (!dragging) return;

    dragging = false;

    revealCover.style.transition = "transform 0.6s ease";

    if (currentY > 100) {

        revealCover.classList.add("revealed");

    } else {

        revealCover.style.transform = "translateY(0)";

    }

}


goldHandle.addEventListener("pointerup", finishReveal);
goldHandle.addEventListener("pointercancel", finishReveal);