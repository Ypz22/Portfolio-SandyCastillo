import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { colaboraciones } from "../data/content";
import bgMarcas from "../assets/images/fondo para las marcas.png";
import fotoMarcas from "../assets/images/foto para las marcas.png";
import nooni from "../assets/images/nonni-trim.png";
import medicube from "../assets/images/medicube-trim.png";
import yesstyleCampaign from "../assets/images/yesstyle-trim.png";
import charlotteCampaign from "../assets/images/charlotte-trim.png";

const logos = [
  { src: nooni, alt: "nooni", className: "logo-circle--left" },
  { src: medicube, alt: "medicube", className: "logo-circle--right" },
];

export default function Colaboraciones() {
  return (
    <section className="colaboraciones" style={{ backgroundImage: `url(${bgMarcas})` }}>
      <div className="colaboraciones-inner">
        {logos.map((logo, i) => (
          <Reveal
            key={logo.alt}
            direction="down"
            delay={i * 0.15}
            className={`logo-circle ${logo.className}`}
          >
            <motion.img whileHover={{ scale: 1.06 }} src={logo.src} alt={logo.alt} />
          </Reveal>
        ))}

        <Reveal direction="left" delay={0.2} className="campaign-card campaign-card--left">
          <div className="campaign-card-tilt">
            <img src={charlotteCampaign} alt="Charlotte's Magic Beauty Stars" />
          </div>
        </Reveal>

        <Reveal direction="right" delay={0.35} className="campaign-card campaign-card--right">
          <div className="campaign-card-tilt">
            <img src={yesstyleCampaign} alt="Campaña Yesstyle x APLB" />
          </div>
        </Reveal>

        <Reveal direction="scale" delay={0.3} className="colaboraciones-photo-wrap">
          <img src={fotoMarcas} alt="Sandy Castillo" className="colaboraciones-photo" />
        </Reveal>

        <Reveal direction="up" delay={0.5} className="colaboraciones-title-wrap">
          <h2 className="colaboraciones-title">{colaboraciones.title}</h2>
        </Reveal>
      </div>
    </section>
  );
}
