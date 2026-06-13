import obraz from "./footer.png";

function Footer() {
  return (
    <footer>
      <>
        <div className="footer-first-item">
          <img src={obraz} />
          <section>
            <p>Akademia Wit - Galeria Malarstwa</p>
            <p>Prace studentów kierunku Grafika</p>
          </section>

          <section>
            {" "}
            <p className="quote">
              "Sztuka nie odtwarza tego, co widzialne, lecz czyni widzialnym."
            </p>
            <p>Paul Klee</p>
          </section>
        </div>

        <div className="footer-second-item">
          <p>2026 &copy; Akademia Wit</p>
        </div>
      </>
    </footer>
  );
}
export default Footer;
