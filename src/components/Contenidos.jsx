import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Reveal from "./Reveal";
import { contenidos } from "../data/content";
import bg from "../assets/images/fondo contenidos.png";
import phoneFrame from "../assets/images/iphone17.png";

const videos = import.meta.glob("../assets/videos/*.mp4", { eager: true, query: "?url", import: "default" });

function videoUrl(name) {
  return videos[`../assets/videos/${name}`];
}

function PortfolioVideo({ src, label }) {
  const ref = useRef(null);
  const isNearViewport = useInView(ref, { margin: "200px" });

  return (
    <video
      ref={ref}
      className="phone-video"
      src={isNearViewport ? src : undefined}
      aria-label={label}
      preload="metadata"
      autoPlay
      muted
      loop
      playsInline
    />
  );
}

export default function Contenidos() {
  return (
    <section className="contenidos" style={{ backgroundImage: `url(${bg})` }}>
      <div className="contenidos-inner">
        <Reveal direction="down" className="contenidos-title-wrap">
          <h2 className="contenidos-title">{contenidos.title}</h2>
        </Reveal>

        {contenidos.categories.map((cat, i) => (
          <Reveal
            key={cat.video}
            direction={i % 2 === 0 ? "right" : "left"}
            delay={0.12 + (i % 2) * 0.1}
            className="phone-item"
          >
            <motion.div whileHover={{ y: -10, scale: 1.03 }} className="phone-mockup">
              <span className="phone-label">{cat.label}</span>
              <PortfolioVideo
                src={videoUrl(cat.video)}
                label={cat.label}
              />
              <img src={phoneFrame} alt="" className="phone-frame" />
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
