import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { redes } from "../data/content";
import bg from "../assets/images/fondo muestra de redes.png";
import foto from "../assets/images/foto muestra de redes.png";
import insta from "../assets/images/muestra de redes insta.png";
import tiktok from "../assets/images/muestra de redes tiktok.png";

/* Hand-drawn arrows, traced from the artwork. Each rides in its own viewBox
   sized to the stroke's bounding box in the 1018 x 578 frame. */
const ARROW_INSTA = "M 19 76 C 30 66 34 50 30 35 C 26 21 15 10 4 3";
const ARROW_INSTA_HEAD = "M 4 3 L 26 4 M 4 3 L 15 23";
const ARROW_TIKTOK = "M 16 3 C 5 9 1 25 4 40 C 8 57 25 66 46 69";
const ARROW_TIKTOK_HEAD = "M 46 69 L 30 53 M 46 69 L 26 76";

export default function MuestraRedes() {
  return (
    <section className="muestra-redes" style={{ backgroundImage: `url(${bg})` }}>
      <div className="muestra-redes-inner">
        <Reveal direction="scale" className="mr-photo">
          <img src={foto} alt="Sandy Castillo grabando" />
        </Reveal>

        <Reveal direction="left" delay={0.15} className="mr-card mr-card--tiktok">
          <motion.img whileHover={{ scale: 1.03, rotate: -1 }} src={tiktok} alt={`TikTok ${redes.tiktok.handle}`} />
        </Reveal>

        <Reveal direction="right" delay={0.25} className="mr-card mr-card--insta">
          <motion.img whileHover={{ scale: 1.03, rotate: 1 }} src={insta} alt={`Instagram ${redes.instagram.handle}`} />
        </Reveal>

        <Reveal direction="down" delay={0.35} className="mr-label mr-label--insta">
          <span>{redes.instagram.label}</span>
        </Reveal>
        <Reveal direction="up" delay={0.45} className="mr-label mr-label--tiktok">
          <span>{redes.tiktok.label}</span>
        </Reveal>

        <svg className="mr-arrow mr-arrow--insta" viewBox="0 0 37 79" fill="none" aria-hidden="true">
          <path d={ARROW_INSTA} />
          <path d={ARROW_INSTA_HEAD} />
        </svg>
        <svg className="mr-arrow mr-arrow--tiktok" viewBox="0 0 50 78" fill="none" aria-hidden="true">
          <path d={ARROW_TIKTOK} />
          <path d={ARROW_TIKTOK_HEAD} />
        </svg>
      </div>
    </section>
  );
}
