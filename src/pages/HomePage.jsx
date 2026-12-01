
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowRight,
  ArrowLeft,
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
  CheckCircle,
  School,
  Library,
  FlaskConical,
  Dumbbell,
  Camera,
  MapPin
} from "lucide-react";

import ProgrammesSection from "../components/ProgrammesSection";
import useFetch from "../hooks/useFetch";
import {
  getAnnouncements,
  getTeachers,
  getEvents
} from "../api/api";

const fallbackTeacherImage =
  "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=700&q=80";

const galleryItems = [
  {
    id: 1,
    title: "Classroom Learning",
    category: "Classroom",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=85"
  },
  {
    id: 2,
    title: "Creative Arts",
    category: "Creativity",
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1000&q=85"
  },
  {
    id: 3,
    title: "Learning Together",
    category: "Classroom",
    image:
      "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1000&q=85"
  },
  {
    id: 4,
    title: "Music and Expression",
    category: "Creativity",
    image:
      "https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&w=1000&q=85"
  },
  {
    id: 5,
    title: "Outdoor Activities",
    category: "Sports",
    image:
      "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1000&q=85"
  },
  {
    id: 6,
    title: "Discovering the World",
    category: "Classroom",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1000&q=85"
  }
];

const facilities = [
  {
    id: 1,
    title: "Modern Classrooms",
    icon: School,
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=85",
    description:
      "A welcoming learning environment designed to support participation, discovery and meaningful classroom experiences.",
    highlights: [
      "Supportive learning spaces",
      "Learner-centred activities",
      "An environment that encourages participation"
    ]
  },
  {
    id: 2,
    title: "Library and Reading",
    icon: Library,
    image:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=900&q=85",
    description:
      "Reading spaces help learners develop language, imagination, curiosity and a lifelong interest in books.",
    highlights: [
      "Reading and literacy development",
      "Independent discovery",
      "A love of learning"
    ]
  },
  {
    id: 3,
    title: "Science and Discovery",
    icon: FlaskConical,
    image:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=900&q=85",
    description:
      "Practical exploration and observation help learners develop curiosity and understand the world around them.",
    highlights: [
      "Observation and exploration",
      "Practical learning experiences",
      "Problem-solving skills"
    ]
  },
  {
    id: 4,
    title: "Sports and Recreation",
    icon: Dumbbell,
    image:
      "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=900&q=85",
    description:
      "Physical activities can help children develop teamwork, coordination, confidence and healthy habits.",
    highlights: [
      "Teamwork and cooperation",
      "Physical development",
      "Confidence and participation"
    ]
  }
];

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
  const [selectedFacility, setSelectedFacility] = useState(null);
  const [selectedGalleryImage, setSelectedGalleryImage] = useState(null);
  const [galleryFilter, setGalleryFilter] = useState("All");
  const [teacherStart, setTeacherStart] = useState(0);

  const {
    data: announcements,
    loading: announcementsLoading,
    error: announcementsError
  } = useFetch(getAnnouncements);

  const {
    data: teachers,
    loading: teachersLoading,
    error: teachersError
  } = useFetch(getTeachers);

  const {
    data: events,
    loading: eventsLoading,
    error: eventsError
  } = useFetch(getEvents);

  const publishedAnnouncements = announcements
    .filter((item) => item.status === "Published")
    .slice(0, 3);

  const upcomingEvents = events
    .filter((item) => item.status !== "Cancelled")
    .filter((item) => !item.date || item.date >= new Date().toISOString().slice(0, 10))
    .sort((a, b) => (a.date || "").localeCompare(b.date || ""))
    .slice(0, 3);

  const activeTeachers = teachers.filter(
    (teacher) => teacher.status !== "Inactive"
  );

  const visibleTeachers =
    activeTeachers.length > 0
      ? Array.from(
          { length: Math.min(3, activeTeachers.length) },
          (_, index) =>
            activeTeachers[
              (teacherStart + index) % activeTeachers.length
            ]
        )
      : [];

  const filteredGallery =
    galleryFilter === "All"
      ? galleryItems
      : galleryItems.filter(
          (item) => item.category === galleryFilter
        );

  const closeAllModals = () => {
    setSelectedFeature(null);
    setSelectedFacility(null);
    setSelectedGalleryImage(null);
  };

  useEffect(() => {
    const hasOpenModal =
      selectedFeature || selectedFacility || selectedGalleryImage;

    if (!hasOpenModal) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setSelectedFeature(null);
        setSelectedFacility(null);
        setSelectedGalleryImage(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [selectedFeature, selectedFacility, selectedGalleryImage]);

  const showPreviousTeachers = () => {
    setTeacherStart((current) =>
      current === 0 ? activeTeachers.length - 1 : current - 1
    );
  };

  const showNextTeachers = () => {
    setTeacherStart((current) =>
      (current + 1) % activeTeachers.length
    );
  };

  return (
    <main className="homepage">

      {/* 1. HERO SECTION */}
      <section className="hero">
        <div className="hero-overlay" />

        <div className="hero-content">
          <span className="eyebrow">
            WELCOME TO FRONTRUNNERS ACADEMY
          </span>

          <h1>
            Inspiring Young Minds.
            <span>Building Tomorrow's Leaders.</span>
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
      </section>

      {/* 2. EXCELLENCE FEATURE STRIP */}
      <section className="excellence-strip">
        <div className="hero-badge">
          <div className="excellence-icon">
            <GraduationCap size={32} />
          </div>
          <div>
            <strong>Excellence in Education</strong>
            <small>Growing Future Leaders</small>
          </div>
        </div>

        <p>
          Inspiring every learner to discover their abilities
          and build a bright future.
        </p>
      </section>

      {/* 3. SCHOOL STATISTICS */}
      <section className="statistics-section">
        <div className="statistics-heading">
          <span className="eyebrow">OUR LEARNING COMMUNITY</span>
          <h2>A Journey of Learning and Growth</h2>
        </div>

        <div className="statistics-grid">
          <div className="stat-card">
            <div className="stat-icon"><BookOpen size={25} /></div>
            <strong>9</strong>
            <span>Learning Levels</span>
            <small>Playgroup to Grade 6</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon"><Users size={25} /></div>
            <strong>Every Child</strong>
            <span>Matters to Us</span>
            <small>Individual growth and support</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon"><Award size={25} /></div>
            <strong>Holistic</strong>
            <span>Development</span>
            <small>Learning beyond textbooks</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon"><Heart size={25} /></div>
            <strong>One</strong>
            <span>School Community</span>
            <small>Growing together</small>
          </div>
        </div>
      </section>

      {/* 4. WELCOME, MISSION AND VISION */}
      <section className="welcome-section" id="about">
        <div className="welcome-content">
          <span className="eyebrow">WHO WE ARE</span>

          <h2>Learning Today, Leading Tomorrow</h2>

          <p>
            At FrontRunners Academy, education goes beyond
            textbooks. From the early learning stages to
            primary education, we nurture creativity,
            curiosity, discipline and the confidence
            children need to succeed in life.
          </p>

          <div className="mission-vision-grid">
            <div className="mission-vision-card">
              <div><Lightbulb size={21} /></div>
              <h3>Our Mission</h3>
              <p>
                To nurture confident, curious and responsible
                learners through meaningful education and
                supportive learning experiences.
              </p>
            </div>

            <div className="mission-vision-card">
              <div><Trophy size={21} /></div>
              <h3>Our Vision</h3>
              <p>
                To inspire young minds and develop tomorrow's
                leaders through a strong foundation for lifelong
                learning and personal growth.
              </p>
            </div>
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

      {/* 5. ACADEMIC PROGRAMMES */}
      <ProgrammesSection />

      {/* 6. INTERACTIVE SCHOOL FEATURES */}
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
      </section>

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

            <div className={`feature-modal-icon feature-${selectedFeature.color}`}>
              {(() => {
                const Icon = selectedFeature.icon;
                return <Icon size={36} />;
              })()}
            </div>

            <span className="eyebrow">DISCOVER FRONTRUNNERS</span>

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

      {/* 7. TEACHERS */}
      <section className="teachers-section" id="teachers">
        <div className="section-heading">
          <span className="eyebrow">THE PEOPLE BEHIND THE LEARNING</span>
          <h2>Meet Our Dedicated Educators</h2>
          <p>
            Our teachers guide, encourage and support learners
            throughout their educational journey.
          </p>
        </div>

        {teachersLoading && (
          <p className="homepage-message">Loading teacher profiles...</p>
        )}

        {teachersError && (
          <p className="homepage-message">
            Teacher profiles are temporarily unavailable.
          </p>
        )}

        {!teachersLoading && !teachersError && activeTeachers.length === 0 && (
          <p className="homepage-message">
            Teacher profiles will be available soon.
          </p>
        )}

        {!teachersLoading && !teachersError && activeTeachers.length > 0 && (
          <>
            <div className="teachers-grid">
              {visibleTeachers.map((teacher) => (
                <article className="teacher-card" key={teacher.id}>
                  <div className="teacher-image">
                    <img
                      src={teacher.image || fallbackTeacherImage}
                      alt={teacher.name}
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src = fallbackTeacherImage;
                      }}
                    />
                  </div>

                  <div className="teacher-info">
                    <span className="teacher-grade">
                      {teacher.grade || "FrontRunners Academy"}
                    </span>

                    <h3>{teacher.name}</h3>
                    <p className="teacher-position">
                      {teacher.position || "Educator"}
                    </p>

                    <p className="teacher-qualification">
                      {teacher.qualification || "Qualified Educator"}
                    </p>

                    {Array.isArray(teacher.subjects) &&
                      teacher.subjects.length > 0 && (
                        <div className="teacher-subjects">
                          {teacher.subjects.slice(0, 3).map((subject) => (
                            <span key={subject}>{subject}</span>
                          ))}
                        </div>
                      )}
                  </div>
                </article>
              ))}
            </div>

            {activeTeachers.length > 1 && (
              <div className="carousel-controls">
                <button
                  type="button"
                  onClick={showPreviousTeachers}
                  aria-label="Previous teachers"
                >
                  <ArrowLeft size={19} />
                </button>

                <span>
                  {teacherStart + 1} / {activeTeachers.length}
                </span>

                <button
                  type="button"
                  onClick={showNextTeachers}
                  aria-label="Next teachers"
                >
                  <ArrowRight size={19} />
                </button>
              </div>
            )}
          </>
        )}
      </section>

      {/* 8. FACILITIES */}
      <section className="facilities-section">
        <div className="section-heading">
          <span className="eyebrow">EXPLORE OUR LEARNING ENVIRONMENT</span>
          <h2>Spaces That Inspire Discovery</h2>
          <p>
            Explore the kinds of learning and activity spaces
            that support a well-rounded school experience.
          </p>
        </div>

        <div className="facilities-grid">
          {facilities.map((facility) => {
            const Icon = facility.icon;

            return (
              <button
                type="button"
                className="facility-card"
                key={facility.id}
                onClick={() => setSelectedFacility(facility)}
              >
                <div className="facility-image">
                  <img
                    src={facility.image}
                    alt={facility.title}
                    loading="lazy"
                  />
                  <span className="facility-icon">
                    <Icon size={23} />
                  </span>
                </div>

                <div className="facility-info">
                  <h3>{facility.title}</h3>
                  <span>
                    Explore facility <ArrowRight size={16} />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* FACILITY DETAILS MODAL */}
      {selectedFacility && (
        <div
          className="facility-modal-overlay"
          onClick={() => setSelectedFacility(null)}
        >
          <div
            className="facility-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="facility-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="facility-modal-close"
              onClick={() => setSelectedFacility(null)}
              aria-label="Close facility details"
            >
              <X size={22} />
            </button>

            <img
              src={selectedFacility.image}
              alt={selectedFacility.title}
            />

            <div className="facility-modal-content">
              <span className="eyebrow">OUR LEARNING ENVIRONMENT</span>
              <h2 id="facility-modal-title">
                {selectedFacility.title}
              </h2>
              <p>{selectedFacility.description}</p>

              <ul>
                {selectedFacility.highlights.map((item) => (
                  <li key={item}>
                    <CheckCircle size={17} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* SCHOOL LIFE AND GALLERY */}
      <section className="gallery-section" id="gallery">
        <div className="section-heading">
          <span className="eyebrow">LIFE AT FRONTRUNNERS</span>
          <h2>Learning, Creativity and Discovery</h2>
          <p>
            Explore the activities and experiences that make
            learning an exciting journey.
          </p>
        </div>

        <div className="gallery-filters" aria-label="Filter gallery">
          {["All", "Classroom", "Creativity", "Sports"].map((filter) => (
            <button
              type="button"
              key={filter}
              className={galleryFilter === filter ? "active" : ""}
              onClick={() => setGalleryFilter(filter)}
              aria-pressed={galleryFilter === filter}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {filteredGallery.map((item) => (
            <button
              type="button"
              className="gallery-card"
              key={item.id}
              onClick={() => setSelectedGalleryImage(item)}
              aria-label={`View ${item.title}`}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
              />
              <span className="gallery-caption">
                <strong>{item.title}</strong>
                <Camera size={20} />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* GALLERY LIGHTBOX */}
      {selectedGalleryImage && (
        <div
          className="gallery-lightbox"
          onClick={() => setSelectedGalleryImage(null)}
        >
          <button
            type="button"
            className="gallery-lightbox-close"
            onClick={() => setSelectedGalleryImage(null)}
            aria-label="Close gallery image"
          >
            <X size={27} />
          </button>

          <img
            src={selectedGalleryImage.image}
            alt={selectedGalleryImage.title}
            onClick={(event) => event.stopPropagation()}
          />

          <p>{selectedGalleryImage.title}</p>
        </div>
      )}

      {/* 9. ANNOUNCEMENTS AND EVENTS */}
      <section className="updates-section">
        <div className="updates-column">
          <div className="section-heading section-heading-left">
            <span className="eyebrow">STAY INFORMED</span>
            <h2>Latest Announcements</h2>
            <p>Important news and updates from our school.</p>
          </div>

          {announcementsLoading && (
            <p className="homepage-message">Loading announcements...</p>
          )}

          {announcementsError && (
            <p className="homepage-message">
              Announcements are temporarily unavailable.
            </p>
          )}

          {!announcementsLoading &&
            !announcementsError &&
            publishedAnnouncements.length === 0 && (
              <p className="homepage-message">
                There are currently no new announcements.
              </p>
            )}

          {!announcementsLoading &&
            !announcementsError &&
            publishedAnnouncements.map((item) => (
              <article className="update-card" key={item.id}>
                <div className="update-icon">
                  <Megaphone size={22} />
                </div>

                <div>
                  <span className="update-category">
                    {item.category || "School News"}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>

                  <small>
                    <CalendarDays size={15} />
                    {item.date
                      ? new Date(`${item.date}T00:00:00`).toLocaleDateString()
                      : "School update"}
                  </small>
                </div>
              </article>
            ))}
        </div>

        <div className="updates-column">
          <div className="section-heading section-heading-left">
            <span className="eyebrow">MARK YOUR CALENDAR</span>
            <h2>Upcoming Events</h2>
            <p>Keep up with activities and school occasions.</p>
          </div>

          {eventsLoading && (
            <p className="homepage-message">Loading events...</p>
          )}

          {eventsError && (
            <p className="homepage-message">
              School events are temporarily unavailable.
            </p>
          )}

          {!eventsLoading && !eventsError && upcomingEvents.length === 0 && (
            <p className="homepage-message">
              No upcoming events have been announced.
            </p>
          )}

          {!eventsLoading &&
            !eventsError &&
            upcomingEvents.map((event) => (
              <article className="event-card" key={event.id}>
                <div className="event-date">
                  <CalendarDays size={23} />
                  <strong>
                    {event.date
                      ? new Date(`${event.date}T00:00:00`).toLocaleDateString(
                          "en-GB",
                          { day: "2-digit", month: "short" }
                        )
                      : "TBA"}
                  </strong>
                </div>

                <div className="event-info">
                  <h3>{event.title}</h3>
                  <p>{event.description}</p>

                  <small>
                    <MapPin size={14} />
                    {event.location || "School venue"}
                    {event.time ? ` · ${event.time}` : ""}
                  </small>
                </div>
              </article>
            ))}
        </div>
      </section>

      {/* 10. ADMISSIONS CALL TO ACTION */}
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

          <Link to="/about" className="btn btn-outline homepage-about-btn">
            Discover Our School
          </Link>
        </div>
      </section>

    </main>
  );
}

export default HomePage;
