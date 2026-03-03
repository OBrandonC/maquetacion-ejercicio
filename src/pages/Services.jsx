import Card from "../components/Card";
import NavBar from "../components/NavBar";

function Services() {
  return (
    <main>
      <NavBar />
      <div className="content-area">
        <header className="content-header">
          <p>Componente Uno</p>
        </header>
        <section className="cards-section">
          <Card />
          <Card />
        </section>
      </div>
    </main>
  );
}
export default Services;