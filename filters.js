// FILTROS

const filter_ubicacion = document.getElementById("filter-ubicacion");

// BEST WAY TO DO IT:
// jobs.forEach(job => {
//   const modalidad = job.getAttribute("data-modalidad");
//   const isShown = selectedValue == '' || selectedValue === modalidad;
//   job.classList.toggle('hidden', !isShown);
// })



filter_ubicacion?.addEventListener("change", () => {
  const jobs = document.querySelectorAll(".card-position");
  const selectedValue = filter_ubicacion.value;
  //const modalidad = job.getAttribute("data-modalidad"); OTRA FORMA DE OBTENER LOS data attributes
  jobs.forEach((job) => {
    if (
      job.dataset.ubicacion === filter_ubicacion.value ||
      filter_ubicacion.value === "ubicacion"
    ) {
      job.style.display = "flex";
    } else {
      job.style.display = "none";
    }
  });
});

//TODO Other filters
