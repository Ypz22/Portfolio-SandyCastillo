import Reveal from "./Reveal";
import { curiosidades } from "../data/content";
import bg from "../assets/images/fondo curiosidades.png";
import foto from "../assets/images/sandy-curiosidades.png";

export default function Curiosidades() {
  return (
    <section className="curiosidades" style={{ backgroundImage: `url(${bg})` }}>
      <div className="curiosidades-inner">
        <Reveal direction="left" className="cur-photo">
          <img src={foto} alt="Sandy Castillo" />
        </Reveal>

        <Reveal direction="right" className="cur-title">
          <h2>{curiosidades.title}</h2>
        </Reveal>

        {curiosidades.items.map((item, i) => (
          <Reveal
            key={item}
            direction={i % 2 === 0 ? "right" : "left"}
            delay={0.1 + i * 0.09}
            className={`cur-row cur-row--${i + 1}`}
          >
            <span className="cur-num">{i + 1}.</span>
            <span className="cur-text">{item}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
