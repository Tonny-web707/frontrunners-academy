
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowRight,
  BookOpen,
  Users,
  Award,
  GraduationCap,
  Heart,
  Lightbulb,
  ShieldCheck,
  Star,
  Trophy,
  Music,
  Palette,
  CalendarDays,
  Megaphone,
  X,
  Sparkles,
  CheckCircle
} from "lucide-react";

import ProgrammesSection from "../components/ProgrammesSection";
import useFetch from "../hooks/useFetch";
import { getAnnouncements } from "../api/api";

// Information displayed when a visitor clicks a school feature.
const schoolFeatures = [
  {
    id: 1,
    title: "Quality Education",
    subtitle: "Building a strong academic foundation",
    icon: BookOpen,
    color: "blue",
    description:
      "We believe every child deserves an engaging, meaningful and well-supported learning experience. Our approach encourages learners to understand concepts, ask questions and develop a genuine love for learning.",
    highlights: [
      "Strong foundations in literacy and numeracy",
      "Learning through exploration and discovery",
      "Encouraging curiosity and critical thinking",
      "Supporting learners at different stages",
      "Developing confidence in problem-solving"
    ],
    experience:
      "From early language development in Playgroup to more advanced learning in Grade 6, we aim to make every educational stage purposeful."
  },
  {
    id: 2,
    title: "Dedicated Teachers",
    subtitle: "Guiding every child towards success",
    icon: Users,
    color: "yellow",
    description:
      "Teachers play an important role in shaping a child's future. We value patient, supportive educators who guide learners, recognise their abilities and encourage them to reach their potential.",
    highlights: [
      "Guidance and support throughout learning",
      "Encouragement and positive motivation",
      "Recognising individual learning needs",
      "Creating opportunities for participation",
      "Promoting a positive classroom experience"
    ],
    experience:
      "We believe meaningful relationships between teachers and learners help children feel confident, supported and ready to participate."
  },
  {
    id: 3,
    title: "Nurturing Environment",
    subtitle: "A place where every child belongs",
    icon: Heart,
    color: "pink",
    description:
      "Children learn best when they feel welcomed, respected and supported. We aim to create a caring school environment where learners can express themselves, make friends and develop confidence.",
    highlights: [
      "Promoting kindness and respect",
      "Encouraging positive friendships",
      "Supporting social and emotional growth",
      "Building confidence and independence",
      "Creating a welcoming school community"
    ],
    experience:
      "Our goal is for every learner to feel valued and encouraged to take part in school life."
  },
  {
    id: 4,
    title: "Creativity and Discovery",
    subtitle: "Encouraging young minds to explore",
    icon: Lightbulb,
    color: "purple",
    description:
      "We encourage children to explore ideas, ask questions, experiment and express themselves. Creativity helps learners discover their interests and approach challenges with imagination.",
    highlights: [
      "Creative arts and practical activities",
      "Exploration and observation",
      "Imaginative thinking",
      "Learning through hands-on experiences",
      "Developing curiosity and innovation"
    ],
    experience:
      "Whether through art, storytelling, music or classroom activities, we want learners to discover the joy of trying something new."
  },
  {
    id: 5,
    title: "Good Character",
    subtitle: "Growing with values and responsibility",
    icon: ShieldCheck,
    color: "green",
    description:
      "Education is about more than academic achievement. We encourage learners to develop positive values and become responsible members of their families and communities.",
    highlights: [
      "Honesty and integrity",
      "Respect for others",
      "Personal responsibility",
      "Discipline and self-confidence",
      "Kindness and consideration"
    ],
    experience:
      "We aim to help children understand the importance of making good choices and treating others with respect."
  },
  {
    id: 6,
    title: "Holistic Development",
    subtitle: "Developing the whole child",
    icon: Trophy,
    color: "orange",
    description:
      "Every child has different strengths and interests. We value development across academic, social, emotional, physical and creative areas so that learners can grow in a balanced way.",
    highlights: [
      "Academic and intellectual development",
      "Social skills and teamwork",
      "Creative expression and talent discovery",
      "Confidence and leadership",
      "Personal growth and independence"
    ],
    experience:
      "We want learners to discover their abilities, celebrate progress and develop the confidence to take on new challenges."
  }
];

function HomePage() {
  const [selectedFeature, setSelectedFeature] = useState(null);

  const {
    data: announcements,
    loading: announcementsLoading,
    error: announcementsError
  } = useFetch(getAnnouncements);

  const publishedAnnouncements = announcements
    .filter((item) => item.status === "Published")
    .slice(0, 3);

  // Allow visitors to close the feature details using Escape.
  useEffect(() => {
    if (!selectedFeature) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setSelectedFeature(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [selectedFeature]);

  return (
    <main className="homepage">

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <span className="eyebrow">
            WELCOME TO FRONTRUNNERS ACADEMY
          </span>

          <h1>
            Inspiring Young Minds.
            <span> Building Tomorrow's Leaders.</span>
          </h1>

          <p>
            From Playgroup to Grade 6, we provide a nurturing
            and supportive learning environment where every
            child can discover their potential, develop
            confidence and achieve excellence.
          </p>

          <div className="hero-actions">
            <Link to="/admissions" className="btn btn-primary">
              Apply for Admission
              <ArrowRight size={18} />
            </Link>

            <Link to="/about" className="btn btn-outline">
              Discover Our School
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="hero-trust">
            <span><Star size={16} /> Quality Learning</span>
            <span><Heart size={16} /> Nurturing Environment</span>
            <span><GraduationCap size={16} /> Future Leaders</span>
          </div>
        </div>

        <div className="hero-badge">
          <GraduationCap size={30} />

          <div>
            <strong>Excellence in Education</strong>
            <small>Growing Future Leaders</small>
          </div>
        </div>
      </section>

      {/* QUICK HIGHLIGHTS */}
      <section className="quick-highlights">
        <div className="highlight-item">
          <BookOpen size={28} />
          <div>
            <strong>9 Learning Levels</strong>
            <span>Playgroup to Grade 6</span>
          </div>
        </div>

        <div className="highlight-item">
          <Users size={28} />
          <div>
            <strong>Dedicated Educators</strong>
            <span>Supporting Every Learner</span>
          </div>
        </div>

        <div className="highlight-item">
          <Award size={28} />
          <div>
            <strong>Holistic Education</strong>
            <span>Learning Beyond Books</span>
          </div>
        </div>
      </section>

      {/* WELCOME SECTION */}
      <section className="welcome-section" id="about">
        <div className="welcome-content">
          <div className="section-heading">
            <span className="eyebrow">WHO WE ARE</span>

            <h2>Learning Today, Leading Tomorrow</h2>

            <p>
              At FrontRunners Academy, education goes beyond
              textbooks. From the early learning stages to
              primary education, we nurture creativity,
              curiosity, discipline and the confidence
              children need to succeed in life.
            </p>
          </div>

          <Link to="/about" className="text-link">
            Learn More About Our School
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="welcome-image">
          <img
            src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=85"
            alt="Learners participating in a classroom activity"
            loading="lazy"
          />

          <div className="welcome-image-caption">
            <GraduationCap size={25} />
            <span>Every Child Has the Potential to Shine</span>
          </div>
        </div>
      </section>

      {/* INTERACTIVE SCHOOL FEATURES */}
      <section className="features-section">
        <div className="section-heading">
          <span className="eyebrow">THE FRONTRUNNERS ADVANTAGE</span>

          <h2>What Makes Our School Special?</h2>

          <p>
            Discover the values and experiences that shape
            the FrontRunners Academy learning journey.
            Select a feature to explore more.
          </p>
        </div>

        <div className="feature-grid">
          {schoolFeatures.map((feature) => {
            const Icon = feature.icon;

            return (
              <button
                type="button"
                className={`feature-card feature-${feature.color}`}
                key={feature.id}
                onClick={() => setSelectedFeature(feature)}
                aria-label={`Learn more about ${feature.title}`}
                aria-haspopup="dialog"
              >
                <div className="feature-icon">
                  <Icon size={30} />
                </div>

                <h3>{feature.title}</h3>

                <p>{feature.subtitle}</p>

                <span className="feature-learn-more">
                  Explore this feature
                  <ArrowRight size={17} />
                </span>
              </button>
            );
          })}
        </div>

        {/* FEATURE DETAILS MODAL */}
        {selectedFeature && (
          <div
            className="feature-modal-overlay"
            onClick={() => setSelectedFeature(null)}
          >
            <div
              className="feature-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="feature-modal-title"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className="feature-modal-close"
                onClick={() => setSelectedFeature(null)}
                aria-label="Close feature details"
              >
                <X size={23} />
              </button>

              <div
                className={`feature-modal-icon feature-${selectedFeature.color}`}
              >
                {(() => {
                  const Icon = selectedFeature.icon;
                  return <Icon size={36} />;
                })()}
              </div>

              <span className="eyebrow">
                DISCOVER FRONTRUNNERS
              </span>

              <h2 id="feature-modal-title">
                {selectedFeature.title}
              </h2>

              <h4>{selectedFeature.subtitle}</h4>

              <p className="feature-modal-description">
                {selectedFeature.description}
              </p>

              <div className="feature-modal-highlights">
                <h3>
                  <Sparkles size={20} />
                  What this means for our learners
                </h3>

                <ul>
                  {selectedFeature.highlights.map((item, index) => (
                    <li key={`${selectedFeature.id}-${index}`}>
                      <CheckCircle size={18} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="feature-experience">
                <h3>A FrontRunners experience</h3>
                <p>{selectedFeature.experience}</p>
              </div>

              <div className="feature-modal-actions">
                <Link
                  to="/about"
                  className="btn btn-primary"
                  onClick={() => setSelectedFeature(null)}
                >
                  Discover Our School
                  <ArrowRight size={18} />
                </Link>

                <button
                  type="button"
                  className="feature-modal-secondary"
                  onClick={() => setSelectedFeature(null)}
                >
                  Continue Exploring
                </button>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* ACADEMIC PROGRAMMES */}
      <ProgrammesSection />

      {/* LEARNING BEYOND THE CLASSROOM */}
      <section className="school-life-section">
        <div className="section-heading">
          <span className="eyebrow">MORE THAN CLASSROOM LEARNING</span>

          <h2>Learning, Creativity and Discovery</h2>

          <p>
            We believe that children learn and grow through
            different experiences, interests and talents.
          </p>
        </div>

        <div className="school-life-grid">
          <article className="school-life-card">
            <img
              src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=800&q=85"
              alt="Children learning and playing together"
              loading="lazy"
            />

            <div>
              <Users size={25} />
              <h3>Social Development</h3>
              <p>
                Building friendships, teamwork and confidence.
              </p>
            </div>
          </article>

          <article className="school-life-card">
            <img
              src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=85"
              alt="Creative art and painting activity"
              loading="lazy"
            />

            <div>
              <Palette size={25} />
              <h3>Arts and Creativity</h3>
              <p>
                Encouraging imagination and creative expression.
              </p>
            </div>
          </article>

          <article className="school-life-card">
            <img
              src="https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&w=800&q=85"
              alt="Musical instruments and creative music activity"
              loading="lazy"
            />

            <div>
              <Music size={25} />
              <h3>Music and Talent</h3>
              <p>
                Discovering interests and developing talents.
              </p>
            </div>
          </article>
        </div>

        <div className="school-life-action">
          <Link to="/about" className="btn btn-primary">
            Discover Our School
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* ADMISSIONS CTA */}
      <section className="admissions-section" id="admissions">
        <div>
          <span className="eyebrow">JOIN OUR SCHOOL COMMUNITY</span>

          <h2>Give Your Child a Great Start</h2>

          <p>
            We welcome applications for Playgroup, PP1, PP2
            and Grades 1 to 6. Take the first step towards
            an exciting learning journey at FrontRunners Academy.
          </p>
        </div>

        <Link to="/admissions" className="btn btn-primary">
          Start Your Application
          <ArrowRight size={18} />
        </Link>
      </section>

      {/* ANNOUNCEMENTS */}
      <section className="home-announcements">
        <div className="section-heading">
          <span className="eyebrow">STAY INFORMED</span>

          <h2>Latest School Announcements</h2>

          <p>
            Keep up with important school news and updates.
          </p>
        </div>

        {announcementsLoading && (
          <p className="programme-message">
            Loading announcements...
          </p>
        )}

        {announcementsError && (
          <p className="programme-message">
            School announcements are temporarily unavailable.
            Please try again later.
          </p>
        )}

        {!announcementsLoading &&
          !announcementsError &&
          publishedAnnouncements.length === 0 && (
            <p className="programme-message">
              There are currently no new announcements.
            </p>
          )}

        {!announcementsLoading &&
          !announcementsError &&
          publishedAnnouncements.length > 0 && (
            <div className="announcements-grid">
              {publishedAnnouncements.map((item) => (
                <article className="announcement-card" key={item.id}>
                  <div className="announcement-icon">
                    <Megaphone size={24} />
                  </div>

                  <span className="announcement-category">
                    {item.category || "School News"}
                  </span>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                  <div className="announcement-date">
                    <CalendarDays size={16} />
                    {item.date
                      ? new Date(`${item.date}T00:00:00`).toLocaleDateString()
                      : "School update"}
                  </div>
                </article>
              ))}
            </div>
          )}
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="homepage-final-cta">
        <span className="eyebrow">YOUR CHILD'S FUTURE STARTS HERE</span>

        <h2>Let's Build a Brighter Future Together</h2>

        <p>
          Discover the FrontRunners Academy experience
          and take the next step in your child's education.
        </p>

        <div className="hero-actions">
          <Link to="/admissions" className="btn btn-primary">
            Apply Now
            <ArrowRight size={18} />
          </Link>

          <Link to="/about" className="btn btn-outline">
            Contact Our School
          </Link>
        </div>
      </section>

    </main>
  );
}

export default HomePage;
