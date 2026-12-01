
import { useState } from "react";
import { Link } from "react-router-dom";

import {
  BookOpen,
  ArrowRight,
  Users,
  X,
  CheckCircle,
  GraduationCap
} from "lucide-react";

function ProgrammeCard({ programme }) {
  const [showDetails, setShowDetails] = useState(false);

  const fallbackImage =
    "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=85";

  const secondFallbackImage =
    "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=900&q=85";

  // Use actual programme gallery images when available.
  // Otherwise, show temporary classroom photographs.
  const galleryImages =
    Array.isArray(programme.gallery) && programme.gallery.length > 0
      ? programme.gallery
      : [
          programme.image || fallbackImage,
          secondFallbackImage
        ];

  const closeDetails = () => setShowDetails(false);

  return (
    <>
      <article className="programme-card">
        <div className="programme-image">
          <img
            src={programme.image || fallbackImage}
            alt={`${programme.name} learning programme`}
            onError={(event) => {
              event.currentTarget.onerror = null;
              event.currentTarget.src = fallbackImage;
            }}
          />

          <span className="programme-grade">
            {programme.grade}
          </span>
        </div>

        <div className="programme-info">
          <span className="programme-level">
            <GraduationCap size={16} />
            Academic Programme
          </span>

          <h3>{programme.name}</h3>

          <p>{programme.description}</p>

          <div className="programme-subjects">
            <strong>
              <BookOpen size={16} />
              Learning areas
            </strong>

            <ul>
              {programme.subjects?.slice(0, 3).map((subject, index) => (
                <li key={`${subject}-${index}`}>
                  {subject}
                </li>
              ))}
            </ul>
          </div>

          <div className="programme-card-footer">
            <span>
              <Users size={15} />
              {programme.capacity ?? "To be confirmed"} learners
            </span>

            <span className="programme-status">
              {programme.status || "Available"}
            </span>
          </div>

          <button
            type="button"
            className="programme-discover-btn"
            onClick={() => setShowDetails(true)}
          >
            Discover Programme
            <ArrowRight size={18} />
          </button>
        </div>
      </article>

      {/* PROGRAMME DETAILS MODAL */}
      {showDetails && (
        <div
          className="programme-modal-overlay"
          onClick={closeDetails}
        >
          <div
            className="programme-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby={`programme-title-${programme.id}`}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="programme-modal-close"
              onClick={closeDetails}
              aria-label="Close programme details"
            >
              <X size={24} />
            </button>

            <div className="programme-modal-heading">
              <span className="eyebrow">
                EXPLORE OUR ACADEMIC PROGRAMMES
              </span>

              <h2 id={`programme-title-${programme.id}`}>
                {programme.name}
              </h2>

              <span className="programme-modal-grade">
                {programme.grade}
              </span>

              <p>{programme.description}</p>
            </div>

            {/* CLASSROOM PHOTOGRAPHS */}
            <div className="programme-gallery">
              {galleryImages.slice(0, 2).map((image, index) => (
                <div
                  className="programme-gallery-image"
                  key={`${image}-${index}`}
                >
                  <img
                    src={image}
                    alt={`${programme.name} classroom view ${index + 1}`}
                    onError={(event) => {
                      event.currentTarget.onerror = null;
                      event.currentTarget.src =
                        index === 0 ? fallbackImage : secondFallbackImage;
                    }}
                  />

                  <span>
                    {index === 0 ? "Learning Environment" : "Classroom Activities"}
                  </span>
                </div>
              ))}
            </div>

            {/* PROGRAMME INFORMATION */}
            <div className="programme-modal-content">
              <div className="programme-modal-section">
                <h3>
                  <BookOpen size={20} />
                  What learners will explore
                </h3>

                {programme.subjects?.length > 0 ? (
                  <ul className="programme-learning-list">
                    {programme.subjects.map((subject, index) => (
                      <li key={`${subject}-${index}`}>
                        <CheckCircle size={17} />
                        {subject}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>Learning areas will be announced by the school.</p>
                )}
              </div>

              <div className="programme-modal-facts">
                <div>
                  <Users size={22} />
                  <span>Class capacity</span>
                  <strong>
                    {programme.capacity ?? "To be confirmed"}
                  </strong>
                </div>

                <div>
                  <GraduationCap size={22} />
                  <span>Programme level</span>
                  <strong>{programme.grade}</strong>
                </div>
              </div>

              <div className="programme-modal-description">
                <h3>Begin the learning journey</h3>

                <p>
                  At FrontRunners Academy, we aim to give every
                  learner an opportunity to develop knowledge,
                  confidence and essential life skills.
                  Discover how this programme can support
                  your child's next stage of learning.
                </p>
              </div>

              <div className="programme-modal-actions">
                <Link
                  to="/admissions"
                  state={{
                    grade: programme.grade,
                    programmeName: programme.name
                  }}
                  className="btn btn-primary"
                  onClick={closeDetails}
                >
                  Enroll Now
                  <ArrowRight size={18} />
                </Link>

                <button
                  type="button"
                  className="programme-modal-secondary"
                  onClick={closeDetails}
                >
                  Continue Exploring
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default ProgrammeCard;
