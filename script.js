
function revealGift() {
    document.getElementById("giftBox").style.display = "block";
}
// OPEN FULL SCREEN PHOTO

document.querySelectorAll(".photo img").forEach(img => {
    img.addEventListener("click", function() {
        document.getElementById("fullPhoto").src = this.src;

        document.getElementById("photoViewer")
            .classList.add("active");
    });
});

// CLOSE PHOTO

function closePhoto(event) {
    if (
        event.target.id === "photoViewer" ||
        event.target.classList.contains("close-photo")
    ) {
        document.getElementById("photoViewer")
            .classList.remove("active");
    }
}

// OPEN PHOTO
function openPhoto(img) {
  const viewer = document.getElementById("photoViewer");
  const fullPhoto = document.getElementById("fullPhoto");
  const caption = document.getElementById("photoCaption");

  fullPhoto.src = img.src;
  caption.textContent = img.alt;

  viewer.classList.add("active");
  document.body.style.overflow = "hidden";
}

// CLOSE PHOTO
function closePhoto() {
  document.getElementById("photoViewer")
    .classList.remove("active");

  document.body.style.overflow = "auto";
}

// CLOSE USING ESCAPE KEY
document.addEventListener("keydown", function(event) {
  if (event.key === "Escape") {
    closePhoto();
  }
});
