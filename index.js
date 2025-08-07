const gitText = document.querySelector(".git");

const colors = ["red", "green", "blue", "orange", "black"];
let colorIndex = 0;

gitText.addEventListener("click", () => {
  gitText.style.color = colors[colorIndex];
  colorIndex += 1;
  if (colorIndex >= colors.length) colorIndex = 0;
});
