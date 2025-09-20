function showSection(index) {
  const sections = document.querySelectorAll(".section");
  const dots = document.querySelectorAll(".dots span");
  sections.forEach((section, i) => {
    section.classList.remove("active");
    dots[i].classList.remove("active");
  });
  document.getElementById("section" + index).classList.add("active");
  dots[index - 1].classList.add("active");
}
