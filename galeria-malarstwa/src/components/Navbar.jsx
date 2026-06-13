import logo from "./witlogo_sygnet_RGB_czerwone.png";
function Navbar() {
  return (
    <nav>
      <div className="navItem">
        <img src={logo} alt="Logo WIT" />
        <div>
          <h1>Galeria Malarstwa</h1>
          <p>Akademia WIT</p>
        </div>
      </div>

      <div className="navItem">
        <a href="https://www.wit.edu.pl/rekrutacja">Studiuj z nami!</a>
        <a href="#">Logowanie</a>
      </div>
    </nav>
  );
}

export default Navbar;
