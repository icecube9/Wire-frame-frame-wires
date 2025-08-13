document.addEventListener('DOMContentLoaded', () => {
const backLink = document.querySelector('.back-link');
const texts = [
  "click me to go back!",
  "didn't think you would actually click it",
  "You seriously don't want to atleast try??",
  "Really?",
  "... fine"
];
let clickCount = 0;

backLink.addEventListener('click', function(event) {
  if (clickCount < texts.length - 1) {
    event.preventDefault();  
    clickCount++;
    backLink.textContent = texts[clickCount];
  }
  // on third click, navigation will proceed normally
});
});
document.addEventListener('DOMContentLoaded', () => {
  // Get just the file name from the URL (e.g., "page3.html")
  const page = window.location.pathname.split("/").pop();

  if (page === "page3.html") {
    document.body.classList.add("page3-background");
  }
});

document.addEventListener('DOMContentLoaded', () => {
  const originalImage = document.getElementById('originalImage');
  const replacementImages = document.getElementById('replacementImages');
  const changeBtn = document.getElementById('changeBtn');

  changeBtn.addEventListener('click', () => {
    // Hide the original image
    originalImage.style.display = 'none';

    // Show the two replacement images side by side
    replacementImages.style.display = 'flex';
  });
});

