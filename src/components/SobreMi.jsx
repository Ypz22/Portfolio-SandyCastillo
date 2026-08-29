import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { sobreMi } from "../data/content";
import bg from "../assets/images/fondo sobre mi.png";
import foto1 from "../assets/images/foto sobre mi 1.png";
import foto2 from "../assets/images/foto sobre mi 2.png";
import foto3 from "../assets/images/foto sobre mi 3.png";
import foto4 from "../assets/images/foto sobre mi 4.jpg";
import int1 from "../assets/images/intereses1-trim.png";
import int2 from "../assets/images/intereses2-trim.png";
import int3 from "../assets/images/intereses3-trim.png";
import int4 from "../assets/images/intereses4-trim.png";
import int5 from "../assets/images/intereses5-trim.png";

const iconImgs = [int1, int2, int3, int4, int5];

/* Everything is laid out against the source artwork's 1890 x 1064 frame, so the
   arcs below are expressed in those coordinates and ride along with the SVG. */
const FRAME = { w: 1890, h: 1064 };

// Centres of the five icon discs, in frame coordinates.
const ICON_CENTRES = [
  { cx: 1014, cy: 702 },
  { cx: 1248, cy: 702 },
  { cx: 1480, cy: 701 },
  { cx: 1146, cy: 912 },
  { cx: 1368, cy: 913 },
];

const LABEL_RADIUS = 96;

/** 260° arc centred on the top of a disc, drawn so glyphs face outward. */
function labelArc({ cx, cy }, r = LABEL_RADIUS) {
  const dx = r * Math.cos((220 * Math.PI) / 180);
  const dy = r * Math.sin((220 * Math.PI) / 180);
  return `M ${(cx + dx).toFixed(2)} ${(cy - dy).toFixed(2)} A ${r} ${r} 0 1 1 ${(cx - dx).toFixed(2)} ${(cy - dy).toFixed(2)}`;
}

// "Sobre mi" rides a circle centred just above the oval portrait.
const TITLE_ARC = "M 231.66 549.92 A 266 266 0 1 1 680.34 264.08";

export default function SobreMi() {
  return (
    <section className="sobre-mi" style={{ backgroundImage: `url(${bg})` }}>
      <div className="sobre-mi-inner">
        <Reveal direction="scale" className="sm-oval">
          <img src={foto1} alt="Sandy Castillo" />
        </Reveal>

        <Reveal direction="up" delay={0.15} className="sm-mini sm-mini--1">
          <motion.img whileHover={{ scale: 1.06 }} src={foto3} alt="Sandy Castillo probando labial" />
        </Reveal>
        <Reveal direction="up" delay={0.25} className="sm-mini sm-mini--2">
          <motion.img whileHover={{ scale: 1.06 }} src={foto2} alt="Sandy Castillo maquillándose" />
        </Reveal>
        <Reveal direction="up" delay={0.35} className="sm-mini sm-mini--3">
          <motion.img whileHover={{ scale: 1.06 }} src={foto4} alt="Sandy Castillo con un serum" />
        </Reveal>

        <Reveal direction="right" delay={0.1} className="sm-bio">
          <p>{sobreMi.bio}</p>
        </Reveal>

        <Reveal direction="up" delay={0.3} className="sm-int-title">
          <h3>{sobreMi.interesesTitle}</h3>
        </Reveal>
        <Reveal direction="up" delay={0.38} className="sm-int-sub">
          <span>{sobreMi.interesesSubtitle}</span>
        </Reveal>

        {sobreMi.intereses.map((item, i) => (
          <Reveal key={item.label} direction="up" delay={0.45 + i * 0.08} className={`sm-icon sm-icon--${i + 1}`}>
            <motion.img whileHover={{ scale: 1.06 }} src={iconImgs[i]} alt={item.label} />
          </Reveal>
        ))}

        <svg
          className="sm-arcs"
          viewBox={`0 0 ${FRAME.w} ${FRAME.h}`}
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <path id="sm-arc-title" d={TITLE_ARC} fill="none" />
            {ICON_CENTRES.map((c, i) => (
              <path key={i} id={`sm-arc-label-${i}`} d={labelArc(c)} fill="none" />
            ))}
          </defs>

          <text className="sm-arc-title-text">
            <textPath href="#sm-arc-title" startOffset="50%" textAnchor="middle">
              {sobreMi.title}
            </textPath>
          </text>

          {sobreMi.intereses.map((item, i) => (
            <text key={item.label} className="sm-arc-label">
              <textPath href={`#sm-arc-label-${i}`} startOffset="50%" textAnchor="middle">
                {item.label}
              </textPath>
            </text>
          ))}
        </svg>
      </div>
    </section>
  );
}
