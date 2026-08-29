import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { contenidos } from "../data/content";
import bg from "../assets/images/fondo contenidos.png";
import phoneFrame from "../assets/images/iphone17.png";

const videos = import.meta.glob("../assets/videos/*.mp4", { eager: true, query: "?url", import: "default" });

function videoUrl(name) {
  const match = Object.entries(videos).find(([path]) => path.endsWith(name));
  return match ? match[1] : "";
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
            key={cat.label}
            direction={i % 2 === 0 ? "right" : "left"}
            delay={0.12 + i * 0.1}
            className={`phone-item phone-item--${i + 1}`}
          >
            <span className="phone-label">{cat.label}</span>
            <motion.div whileHover={{ y: -10, scale: 1.03 }} className="phone-mockup">
              <video
                className="phone-video"
                src={videoUrl(cat.video)}
                autoPlay
                muted
                loop
                playsInline
              />
              <img src={phoneFrame} alt="" className="phone-frame" />
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
