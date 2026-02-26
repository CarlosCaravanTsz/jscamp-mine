import { useState } from "react";

import { Header as Header } from "./components/Header.jsx";
import { Footer  } from "./components/Footer.jsx";
import {Pagination } from "./components/Pagination.jsx";
import {SearchFormSection} from './components/SearchFormSection.jsx';
import { JobListings } from "./components/JobListings.jsx";

import jobsData from "./data.json";

const RESULTS_PER_PAGE = 5;


function App() {
  const [filters, setFilters] = useState({
    technology: '',
    location: '',
    experienceLevel: '',
  })
  
  const [textToFilter, setTextToFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);


  // PRIMERO APLICAS LOS FILTROS DE LOS SELECTS
  const jobsFilteredByFilters = jobsData.filter(job => {
    return (
      (filters.technology === "" ||
        job.data.technology.includes(filters.technology.toLowerCase())) &&
      (filters.location === "" || job.data.modalidad === filters.location) &&
      (filters.experienceLevel === "" ||
        job.data.nivel === filters.experienceLevel)
    );
  })


  // PRIMERO APLICAS FILTROS, LUEGO PAGINAS
  const jobsWithTextFilter =
    textToFilter === ""
      ? jobsFilteredByFilters
      : jobsFilteredByFilters.filter((job) => {
          return (
            job.titulo.toLowerCase().includes(textToFilter.toLowerCase()) ||
            job.empresa.toLowerCase().includes(textToFilter.toLowerCase())
          );
        });
    

  const totalPages = Math.ceil(jobsWithTextFilter.length / RESULTS_PER_PAGE);

  const pagedResults = jobsWithTextFilter.slice((currentPage - 1) * RESULTS_PER_PAGE, currentPage * RESULTS_PER_PAGE  ); // solo traes una ventana de RESULTS_PER_PAGE de diferencia entre inicio y fin

  const handlePageChange = (page) => {
    setCurrentPage(page);
  }

  const handleSearch = (filters) => {
    setFilters(filters);
    setCurrentPage(1)


  }

  const handleTextChange = (newTextToFilter) => {
    setTextToFilter(newTextToFilter); // Recibimos el valor desde el hijo pero actualizamos el estado en el padre

    setCurrentPage(1);

  }


  return (
    <>
      <Header />
      <main>
        <SearchFormSection
          onSearch={handleSearch}
          onTextFilter={handleTextChange}
        />
        <section>
          <JobListings jobs={pagedResults} />
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </section>
      </main>
      <Footer />
    </>
  ); 
}
export default App
