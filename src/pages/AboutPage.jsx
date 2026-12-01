
import { Link } from "react-router-dom";
import {
  BookOpen,
  Heart,
  Users,
  Lightbulb,
  Trophy,
  ShieldCheck,
  ArrowRight,
  GraduationCap,
  Target,
  Eye,
  Star
} from "lucide-react";

const learningLevels = [
  {
    level: "Playgroup",
    description: "Discovering the joy of learning through play, exploration and social interaction."
  },
  {
    level: "PP1",
    description: "Building early language, numeracy and creative skills."
  },
  {
    level: "PP2",
    description: "Preparing confidently for the transition into primary education."
  },
  {
    level: "Grade 1–3",
    description: "Strengthening literacy, numeracy, communication and problem-solving."
  },
  {
    level: "Grade 4–6",
    description: "Developing independent thinking, leadership and deeper academic understanding."
  }
];

const values = [
  {
    icon: BookOpen,
    title: "Excellence",
    description: "We encourage every learner to strive for their best and develop a lifelong love of learning."
  },
  {
    icon: Heart,
    title: "Care and Respect",
    description: "We nurture a welcoming environment where every child feels valued, supported and respected."
  },
  {
    icon: Lightbulb,
    title: "Creativity",
    description: "We encourage curiosity, imagination and innovative thinking through meaningful experiences."
  },
  {
    icon: ShieldCheck,
    title: "Integrity",
    description: "We promote honesty, responsibility, discipline and good character in everyday life."
  },
  {
    icon: Users,
    title: "Teamwork",
    description: "We help learners build friendships, collaborate and appreciate the strengths of others."
  },
  {
    icon: Trophy,
    title: "Leadership",
    description: "We inspire children to take initiative, build confidence and become positive role models."
  }
];

function AboutPage() {
  return (
    <main className="about-page">

      {/* HERO */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="eyebrow">GET TO KNOW US</span>

          <h1>
            More Than a School.
            <span> A Place to Grow.</span>
          </h1>

          <p>
            At FrontRunners Academy, we believe every child
            has the potential to achieve great things.
            We provide a supportive learning environment
            where young minds are inspired to explore,
            discover and lead.
          </p>

          <Link to="/admissions" className="btn btn-primary">
            Join Our School
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="about-story section-container">
        <div className="about-story-image">
          <img
            src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=85"
            alt="Children learning together in a classroom"
          />
          <div className="story-image-caption">
            <GraduationCap size={28} />
            <span>Inspiring Young Minds</span>
          </div>
        </div>

        <div className="about-story-content">
          <span className="eyebrow">OUR STORY</span>

          <h2>Building Strong Foundations for a Bright Future</h2>

          <p>
            FrontRunners Academy is committed to providing
            quality education that supports the academic,
            social, emotional and creative development of
            every learner.
          </p>

          <p>
            From the first steps in Playgroup to the
            important learning milestones in Grade 6,
            we aim to make every stage of a child's
            educational journey meaningful and rewarding.
          </p>

          <p>
            We believe education should prepare children
            not only for examinations, but also for life.
          </p>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="mission-vision">
        <div className="mission-vision-grid">

          <article className="mission-card">
            <div className="about-icon">
              <Target size={30} />
            </div>

            <span className="eyebrow">OUR MISSION</span>

            <h2>Empowering Every Learner</h2>

            <p>
              To provide a nurturing and stimulating learning
              environment that develops knowledge, character,
              creativity and confidence in every child.
            </p>
          </article>

          <article className="vision-card">
            <div className="about-icon">
              <Eye size={30} />
            </div>

            <span className="eyebrow">OUR VISION</span>

            <h2>Tomorrow's Leaders Start Here</h2>

            <p>
              To inspire a generation of confident,
              responsible and innovative learners who
              positively impact their communities and the world.
            </p>
          </article>

        </div>
      </section>

      {/* LEARNING JOURNEY */}
      <section className="learning-journey section-container">
        <div className="section-heading">
          <span className="eyebrow">THE LEARNING JOURNEY</span>

          <h2>Growing Every Step of the Way</h2>

          <p>
            We support learners from their earliest
            educational experiences through the end of
            primary school.
          </p>
        </div>

        <div className="learning-levels">
          {learningLevels.map((item, index) => (
            <article className="learning-level-card" key={item.level}>
              <div className="level-number">
                {index + 1}
              </div>

              <div>
                <h3>{item.level}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="school-values">
        <div className="section-container">
          <div className="section-heading">
            <span className="eyebrow">WHAT GUIDES US</span>

            <h2>Our Core Values</h2>

            <p>
              The principles that shape our school community
              and guide how we teach, learn and grow together.
            </p>
          </div>

          <div className="values-grid">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <article className="value-card" key={value.title}>
                  <div className="value-icon">
                    <Icon size={28} />
                  </div>

                  <h3>{value.title}</h3>

                  <p>{value.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SCHOOL EXPERIENCE */}
      <section className="school-experience section-container">
        <div>
          <span className="eyebrow">THE FRONTRUNNERS EXPERIENCE</span>

          <h2>Every Child Deserves the Opportunity to Shine</h2>

          <p>
            We want every learner to feel encouraged to ask
            questions, explore new ideas, develop friendships
            and discover their unique strengths.
          </p>

          <ul className="experience-list">
            <li><Star size={18} /> A supportive learning environment</li>
            <li><Star size={18} /> Opportunities for creativity and discovery</li>
            <li><Star size={18} /> Development of confidence and responsibility</li>
            <li><Star size={18} /> Partnership between school and families</li>
          </ul>
        </div>

        <div className="experience-image">
          <img
            src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1000&q=85"
            alt="Young learners enjoying a school activity"
          />
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="about-cta">
        <span className="eyebrow">YOUR CHILD'S FUTURE BEGINS HERE</span>

        <h2>Become Part of the FrontRunners Family</h2>

        <p>
          Give your child a strong foundation for learning,
          growth and future success.
        </p>

        <div className="about-cta-actions">
          <Link to="/admissions" className="btn btn-primary">
            Apply for Admission
            <ArrowRight size={18} />
          </Link>

          <Link to="/academics" className="btn btn-outline">
            Explore Our Classes
          </Link>
        </div>
      </section>

    </main>
  );
}

export default AboutPage;
