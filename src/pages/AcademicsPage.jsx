
import ProgrammesSection from "../components/ProgrammesSection";

function AcademicsPage() {
  return (
    <main>
      <section className="academics-page-hero">
        <span className="eyebrow">LEARN WITH US</span>

        <h1>Our Academic Programmes</h1>

        <p>
          Explore the learning opportunities available
          at FrontRunners Academy.
        </p>
      </section>

      <ProgrammesSection showExploreButton={false} />
    </main>
  );
}

export default AcademicsPage;
