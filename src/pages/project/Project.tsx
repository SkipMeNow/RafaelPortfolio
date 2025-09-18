import Card from "../../components/card/Card";
import cards from "../../config/projects.config";
import { usePopup } from "../../contexts/popupWindow/popup.context";
import styled from "./project.module.css";

export const Project = () => {
  const { open, close, isOpen } = usePopup();

  return (
    <div className={styled.project}>
      <h1>Projects</h1>
      <div className={styled.project__cards}>
        {cards.map((card, index) => (
          <Card
            key={index}
            title={card.title}
            description="Click to view details"
            imageUrl={card.imageUrl}
            onClick={() =>
              open(
                <div className="">
                  <h2>{card.title}</h2>
                  <p className={styled.clamp}>{card.description}</p>
                  <a href={card.link} target="_blank" rel="noopener noreferrer">
                    View Project
                  </a>
                </div>
              )
            }
          />
        ))}
      </div>
    </div>
  );
};

export default Project;
