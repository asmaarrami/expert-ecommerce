import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faInstagram,
  faLinkedinIn,
} from "@fortawesome/free-brands-svg-icons";
import "../css/style1.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-column">
          <h3>EXPERT</h3>

          <p>
            Votre boutique spécialisée dans la vente de matériel informatique
            et d'accessoires technologiques.
          </p>
        </div>

        <div className="footer-column">
  <h3>Contact</h3>

  <p>📍 <a
    href="https://www.google.com/maps/search/?api=1&query=Gabes+Tunisie"
    target="_blank"
    rel="noopener noreferrer"
  > 
    Gabès, Tunisie</a></p>
  <p>📞
    <a href="tel:+216 75 271 457"> +216 75 271 457</a></p>

  <p>
    ✉️ 
    <a href="mailto:lexpert.gabes@gmail.com">
      lexpert.gabes@gmail.com
    </a>
  </p>

</div>

        <div className="footer-column">
          <h3>Suivez-nous</h3>

          <div className="social-links">
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <FontAwesomeIcon icon={faFacebookF} />
            </a>

            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <FontAwesomeIcon icon={faInstagram} />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FontAwesomeIcon icon={faLinkedinIn} />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 EXPERT - Tous droits réservés.</p>
      </div>
    </footer>
  );
}

export default Footer;