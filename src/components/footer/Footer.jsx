import mail from '../../assets/mail.svg';
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer__wrapper" id="contacto">
      <div className="footer__container">
        <h2 className="footer__title">Contáctame</h2>
        <div className="footer__icons">
          <a href="#" className="fab fa-facebook" aria-label="Facebook"></a>
          <a href="#" className="fab fa-x-twitter" aria-label="X Twitter"></a>
          <a href="#" className="fab fa-github" aria-label="GitHub"></a>
          <a href="#" className="fab fa-whatsapp" aria-label="WhatsApp"></a>
        </div>
        <p className="footer__copy">Derechos reservados &copy; ByronTosh</p>
      </div>

      <figure className="footer__img">
        <img src={mail} className="footer__picture" alt="Contáctame" />
      </figure>
    </footer>
  );
};

export default Footer;
