import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { cta, redes } from "../data/content";
import bg from "../assets/images/fondo trabajamos juntos_.png";
import foto from "../assets/images/foto trabajamos juntos_.png";
import { FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa";

export default function TrabajaConmigo() {
  const [line1, line2, line3] = cta.titleLines;
  const [ctaLine1, ctaLine2] = cta.ctaLines;

  return (
    <section className="trabaja-conmigo" style={{ backgroundImage: `url(${bg})` }} id="contacto">
      <div className="trabaja-conmigo-inner">
        <Reveal direction="scale" className="tc-photo">
          <img src={foto} alt="Sandy Castillo con su familia" />
        </Reveal>

        <Reveal direction="right" className="tc-title">
          <h2>
            <span className="tc-line tc-line--1">{line1}</span>
            <span className="tc-line tc-line--2">{line2}</span>
            <span className="tc-line tc-line--3">{line3}</span>
          </h2>
        </Reveal>

        <Reveal direction="up" delay={0.3} className="tc-socials">
          <motion.a
            whileHover={{ y: -4, scale: 1.1 }}
            href={redes.tiktok.url}
            target="_blank"
            rel="noreferrer"
            aria-label="TikTok"
          >
            <FaTiktok />
          </motion.a>
          <motion.a
            whileHover={{ y: -4, scale: 1.1 }}
            href={redes.instagram.url}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <FaInstagram />
          </motion.a>
        </Reveal>

        <Reveal direction="up" delay={0.4} className="tc-cta">
          <motion.a
            whileHover={{ scale: 1.04 }}
            href={redes.whatsapp.url}
            target="_blank"
            rel="noreferrer"
          >
            <span className="tc-cta-line tc-cta-line--1">
              <FaWhatsapp /> {ctaLine1}
            </span>
            <span className="tc-cta-line tc-cta-line--2">{ctaLine2}</span>
          </motion.a>
        </Reveal>
      </div>
    </section>
  );
}
