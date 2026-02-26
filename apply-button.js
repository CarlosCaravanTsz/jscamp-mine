// AGREGANDO EVENTO A BOTONES
const jobListingSection = document.querySelector("#container-grid-list");

jobListingSection?.addEventListener("click", (e) => {
  const element = e.target;

  if (element.classList.contains("btnaplicar")) {
    element.textContent = "Aplicado!";
    element.classList.add("applied");
    element.disabled = true;
  }
});


// const botones = document.querySelectorAll(".card-position-top button");

// botones.forEach((b) => {
//   b.addEventListener('click', () => {
//     b.textContent = 'Aplicado!'
//     b.classList.add('applied')
//     b.disabled = true
//   })
// })
