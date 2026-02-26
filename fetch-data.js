const jobListingSection = document.querySelector("#container-grid-list");

// FETCHING DATA FROM JSON AND CREATING JOB CARDS
fetch("./data.json")
  .then((response) => response.json())
  .then((jobs) => {
    jobs.forEach((job) => {
      const article = document.createElement("article");
      article.className = "card-position";
      article.setAttribute("data-modalidad", job.data.modalidad);
      article.setAttribute("data-tech", job.data.technology);
      article.setAttribute("data-nivel", job.data.nivel);
      article.setAttribute("data-ubicacion", job.ubicacion);

      article.innerHTML = `<div id="wrapper" class="card-position-top">
              <div class="card-position-text">
                <h3>${job.titulo}</h3>
                <small>${job.empresa} | ${job.ubicacion}</small>
              </div>
              <button class="btnaplicar">Aplicar</button>
            </div>
            <div id="card-position-description">
              <p>
                ${job.descripcion}
              </p>
            </div>`;
      jobListingSection.appendChild(article);
    });
  });
