import styles from '../styles/Navbar.module.css';
import Link from 'next/link';

/**
 * Navigation bar component for Epione.
 *
 * The bar implements a glassmorphism effect using semi‑transparent
 * backgrounds and a backdrop blur. It contains the clinic’s logo on
 * the left, two anchor links in the middle and a Doctolib button on
 * the right. The Doctolib logo is rendered from a public asset
 * (stored in the `public` folder). Links can be updated once the
 * corresponding pages are available.
 */
export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      {/* Left section: clinic logo */}
      <div className={styles.left}>
        <img src="/logo.png" alt="Epione logo" className={styles.logo} />
      </div>
      {/* Center section: Doctolib appointment logo */}
      <div className={styles.center}>
        <a
          href="https://www.doctolib.fr/medecin-generaliste/marmande/elodie-martle"
          target="_blank"
          rel="noopener noreferrer"
        >
          {/* Blue Doctolib logo displayed as an image */}
          <img
            src="/doctolib.png"
            alt="Prendre rendez-vous"
            className={styles.doctolibLogo}
          />
        </a>
      </div>
      {/* Right section: Google Maps pin to locate the cabinet */}
      <div className={styles.right}>
        {/* Internal link to the map page.  Using the Next.js Link
            component enables client‑side navigation without reloading
            the whole application. */}
        <Link href="/map" passHref legacyBehavior>
          <a>
            <img
              src="/google-maps.png"
              alt="Localiser le cabinet"
              className={styles.googleMapsLogo}
            />
          </a>
        </Link>
      </div>
    </nav>
  );
}