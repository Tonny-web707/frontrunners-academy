
import { Link } from "react-router-dom";
import {
  GraduationCap,
  MapPin,
  Phone,
  Mail
} from "lucide-react";

function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-grid">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <GraduationCap size={30} />
            FrontRunners Academy
          </Link>

          <p>
            Inspiring young minds and building tomorrow's
            leaders through quality education.
          </p>
        </div>

        <div>
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <a href="/#about">About Us</a>
          <a href="/#academics">Academics</a>
          <Link to="/admissions">Admissions</Link>
        </div>

        <div>
          <h3>Contact Us</h3>
          <p><MapPin size={17} /> Kenya</p>
          <p><Phone size={17} /> Contact details coming soon</p>
          <p><Mail size={17} /> Email details coming soon</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} FrontRunners Academy.
          All rights reserved.
        </p>
        <p>Inspiring Young Minds. Building Tomorrow's Leaders.</p>
      </div>
    </footer>
  );
}

export default Footer;
