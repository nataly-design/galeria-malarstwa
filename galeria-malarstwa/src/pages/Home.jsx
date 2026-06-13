import { useState } from "react";

import obraz1 from "./margaret_jaszowska.avif";
import obraz2 from "./margaret_jaszowska.avif";
import obraz3 from "./margaret_jaszowska.avif";

const works = [
  {
    id: 1,
    image: obraz1,
    title: "Kompozycja",
    author: "Jan Nowak",
    semester: "Semestr 2",
    year: "2025/2026",
    supervisor: "dr Anna Kowalska",
    subject: "Malarstwo",
    description:
      "Praca przedstawia eksperyment z kolorem, światłem i fakturą. Została wykonana w ramach zajęć z malarstwa.",
  },
  {
    id: 2,
    image: obraz2,
    title: "Martwa natura",
    author: "Anna Nowak",
    semester: "Semestr 2",
    year: "2025/2026",
    supervisor: "dr Anna Kowalska",
    subject: "Malarstwo",
    description:
      "Obraz ukazuje klasyczną martwą naturę z naciskiem na kompozycję, kontrast i relacje między przedmiotami.",
  },
  {
    id: 3,
    image: obraz3,
    title: "Pejzaż",
    author: "Jan Kowalski",
    semester: "Semestr 2",
    year: "2025/2026",
    supervisor: "dr Anna Kowalska",
    subject: "Malarstwo",
    description:
      "Praca inspirowana krajobrazem miejskim. Autor skupił się na perspektywie i nastroju kompozycji.",
  },
  {
    id: 4,
    image: obraz1,
    title: "Kompozycja",
    author: "Jan Nowak",
    semester: "Semestr 2",
    year: "2025/2026",
    supervisor: "dr Anna Kowalska",
    subject: "Malarstwo",
    description:
      "Praca przedstawia eksperyment z kolorem, światłem i fakturą. Została wykonana w ramach zajęć z malarstwa.",
  },
  {
    id: 5,
    image: obraz2,
    title: "Martwa natura",
    author: "Anna Nowak",
    semester: "Semestr 2",
    year: "2025/2026",
    supervisor: "dr Anna Kowalska",
    subject: "Malarstwo",
    description:
      "Obraz ukazuje klasyczną martwą naturę z naciskiem na kompozycję, kontrast i relacje między przedmiotami.",
  },
  {
    id: 6,
    image: obraz3,
    title: "Pejzaż",
    author: "Jan Kowalski",
    semester: "Semestr 2",
    year: "2025/2026",
    supervisor: "dr Anna Kowalska",
    subject: "Malarstwo",
    description:
      "Praca inspirowana krajobrazem miejskim. Autor skupił się na perspektywie i nastroju kompozycji.",
  },
];

function Home() {
  const [selectedWork, setSelectedWork] = useState(null);

  return (
    <main>
      <section className="hero">
        <h1>Galeria Malarstwa - Akademia WIT</h1>
        <p>
          Internetowa galeria prezentująca wybrane prace studentów wykonane w
          ramach zajęć z malarstwa.
        </p>
        <a href="#galeria" className="heroBtn">
          Zobacz galerię
        </a>
      </section>

      <section className="about">
        <h2>O przedmiocie</h2>

        <p>
          Przedmiot Malarstwo obejmuje zagadnienia związane z teorią koloru,
          kompozycją obrazu, światłocieniem oraz różnymi technikami malarskimi.
          Studenci poznają zasady budowania obrazu i świadomego wykorzystywania
          środków wyrazu artystycznego.
        </p>

        <div className="aboutGrid">
          <div>
            <h3>Czego dotyczy przedmiot?</h3>
            <p>
              Malarstwa sztalugowego, kompozycji, teorii koloru oraz technik
              malarskich wykorzystywanych w sztuce współczesnej i klasycznej.
            </p>
          </div>

          <div>
            <h3>Rozwijane kompetencje</h3>
            <p>
              Kreatywność, wrażliwość artystyczna, umiejętność pracy z kolorem,
              kompozycją, światłem oraz samodzielne tworzenie projektów.
            </p>
          </div>

          <div>
            <h3>Typy prac</h3>
            <p>
              Portrety, pejzaże, martwe natury, kompozycje abstrakcyjne oraz
              projekty eksperymentalne.
            </p>
          </div>

          <div>
            <h3>Liczba semestrów</h3>
            <p>
              Przedmiot realizowany jest na kilku semestrach kierunku Grafika,
              stopniowo rozwijając umiejętności studentów.
            </p>
          </div>

          <div>
            <h3>Charakter zajęć</h3>
            <p>
              Zajęcia mają charakter warsztatowy, projektowy i artystyczny. Duży
              nacisk kładziony jest na praktykę oraz indywidualny rozwój
              twórczy.
            </p>
          </div>
        </div>
      </section>

      <h2 id="galeria">Galeria prac studenckich</h2>

      <div className="galleryPreview">
        {works.map((work) => (
          <div
            className="workCard"
            key={work.id}
            onClick={() => setSelectedWork(work)}
          >
            <img src={work.image} alt={work.title} />

            <div className="workOverlay">
              <h3>{work.title}</h3>
              <p>{work.author}</p>
            </div>
          </div>
        ))}
      </div>

      {selectedWork && (
        <div className="modal" onClick={() => setSelectedWork(null)}>
          <div className="modalContent" onClick={(e) => e.stopPropagation()}>
            <button className="close" onClick={() => setSelectedWork(null)}>
              ×
            </button>

            <img src={selectedWork.image} alt={selectedWork.title} />
            <h2>{selectedWork.title}</h2>
            <h4>Autor: {selectedWork.author}</h4>
            <p>Prowadzący: {selectedWork.supervisor}</p>
            <p>Przedmiot: {selectedWork.subject}</p>

            <p>
              {selectedWork.semester} | Rok akademicki: {selectedWork.year}
            </p>

            <p>{selectedWork.description}</p>
          </div>
        </div>
      )}
      <section className="teachers">
        <h2>Prowadzący zajęcia</h2>

        <div className="teachersGrid">
          <div className="teacherCard">
            <img src={obraz1} alt="Prowadzący" />
            <h3>dr Anna Kowalska</h3>
            <p>Specjalizacja: malarstwo, kompozycja, teoria koloru</p>
            <p>
              Prowadząca zajęcia z zakresu malarstwa i pracy twórczej.
              Interesuje się sztuką współczesną oraz edukacją artystyczną.
            </p>
          </div>

          <div className="teacherCard">
            <img src={obraz2} alt="Prowadzący" />
            <h3>mgr Piotr Zieliński</h3>
            <p>Specjalizacja: rysunek, pejzaż, techniki klasyczne</p>
            <p>
              Artysta i dydaktyk wspierający studentów w rozwijaniu
              indywidualnego języka artystycznego.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
