import { motion } from "framer-motion";
import { hero, redes } from "../data/content";
import heroPhoto from "../assets/images/foto 1 home.png";
import { FaEnvelope, FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa";

const up = {
  hidden: { opacity: 0, y: 48 },
  show: { opacity: 1, y: 0 },
};

const down = {
  hidden: { opacity: 0, y: -48 },
  show: { opacity: 1, y: 0 },
};

const ease = [0.22, 1, 0.36, 1];

export default function Hero() {
  const [nameLine1, nameLine2] = hero.nameLines;

  return (
    <section className="hero" id="inicio">
      <div className="hero-inner">
        <motion.img
          src={heroPhoto}
          alt={hero.nameLines.join(" ")}
          className="hero-photo"
          initial={{ scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.4, ease }}
        />

        <motion.h1
          className="hero-name"
          initial="hidden"
          animate="show"
          variants={down}
          transition={{ duration: 0.9, ease }}
        >
          <span className="hero-name-line hero-name-line--1">{nameLine1}</span>
          <span className="hero-name-line hero-name-line--2">{nameLine2}</span>
        </motion.h1>

        <motion.p
          className="hero-role"
          initial="hidden"
          animate="show"
          variants={up}
          transition={{ duration: 0.7, delay: 0.2, ease }}
        >
          {hero.role}
        </motion.p>

        <motion.p
          className="hero-tags"
          initial="hidden"
          animate="show"
          variants={up}
          transition={{ duration: 0.7, delay: 0.32, ease }}
        >
          {hero.tags}
        </motion.p>

        <motion.div
          className="hero-socials"
          initial="hidden"
          animate="show"
          variants={up}
          transition={{ duration: 0.7, delay: 0.44, ease }}
        >
          <motion.a
            whileHover={{ y: -4, scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            href={redes.tiktok.url}
            target="_blank"
            rel="noreferrer"
            aria-label="TikTok"
          >
            <FaTiktok />
          </motion.a>
          <motion.a
            whileHover={{ y: -4, scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            href={redes.instagram.url}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <FaInstagram />
          </motion.a>
          <motion.a
            whileHover={{ y: -4, scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            href={redes.whatsapp.url}
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp"
          >
            <FaWhatsapp />
          </motion.a>
        </motion.div>

        <motion.a
          className="hero-email"
          href={`mailto:${hero.email}`}
          initial="hidden"
          animate="show"
          variants={up}
          transition={{ duration: 0.7, delay: 0.56, ease }}
        >
          <FaEnvelope /> {hero.email}
        </motion.a>
      </div>
    </section>
  );
}
