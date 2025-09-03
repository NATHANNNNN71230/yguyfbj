import Head from 'next/head';
import Navbar from '../components/Navbar';
import styles from '../styles/Map.module.css';

/**
 * Page displaying a map with the cabinet’s location.  Instead of
 * relying on the default Google Maps pin, a custom arrow graphic is
 * overlaid on top of the embedded map.  The map itself is loaded
 * using a standard Google Maps embed iframe pointed at the address
 * provided by the client.
 */
export default function MapPage() {
  return (
    <>
      <Head>
        <title>Accès – Cabinet Épione</title>
        <meta
          name="description"
          content="Trouvez le Cabinet Épione à Marmande grâce à notre carte interactive."
        />
      </Head>
      {/* Reuse the same navigation bar at the top */}
      <Navbar />
      <div className={styles.mapWrapper}>
        {/* Google Maps embed for the clinic’s address.  The parameters
            centre the map on 5 Av. des Martyrs de la Résistance,
            47200 Marmande. */}
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2908.0654785357447!2d0.1548462154620849!3d44.50563567910173!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12ab18b5bdf3f243%3A0xac7b78dc8ed5a20f!2s5%20Av.%20des%20Martyrs%20de%20la%20R%C3%A9sistance%2C%2047200%20Marmande%2C%20France!5e0!3m2!1sfr!2sfr!4v1693715666000!5m2!1sfr!2sfr"
          width="100%"
          height="500"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
        {/* Custom marker overlay: the arrow graphic supplied by the client.
            Position it absolutely in the centre of the map container
            with a slight vertical offset so the point sits on the
            location. */}
        <img
          src="/map-arrow.png"
          alt="Repère du cabinet"
          className={styles.marker}
        />
      </div>
    </>
  );
}