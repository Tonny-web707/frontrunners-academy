
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import ProgrammeCard from "./ProgrammeCard";
import useFetch from "../hooks/useFetch";
import { getProgrammes } from "../api/api";

function ProgrammesSection({ showExploreButton = true }) {
  const {
    data: programmes,
    loading,
    error
  } = useFetch(getProgrammes);

  return (
    <section className="programmes-section" id="academics">
      <div className="programmes-heading">
        <span className="eyebrow">OUR ACADEMIC PROGRAMMES</span>

        <h2>Discover Our Learning Programmes</h2>

        <p>
          We provide a supportive learning journey from
          early childhood through primary education.
          Every programme is designed to nurture curiosity,
          knowledge and confidence.
        </p>
      </div>

      {loading && (
        <p className="programme-message">
          Loading academic programmes...
        </p>
      )}

      {error && (
        <div className="programme-error">
          <p>We could not load the academic programmes.</p>
          <p>{error}</p>
          <p>Please check that JSON Server is running on port 3001.</p>
        </div>
      )}

      {!loading && !error && programmes.length === 0 && (
        <p className="programme-message">
          No academic programmes are currently available.
        </p>
      )}

      {!loading && !error && programmes.length > 0 && (
        <div className="programmes-grid">
          {programmes.map((programme) => (
            <ProgrammeCard
              key={programme.id}
              programme={programme}
            />
          ))}
        </div>
      )}

      {showExploreButton && (
        <div className="programmes-action">
          <Link to="/academics" className="btn btn-primary">
            Explore All Academic Programmes
            <ArrowRight size={18} />
          </Link>
        </div>
      )}
    </section>
  );
}

export default ProgrammesSection;
