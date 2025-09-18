import React from "react";
import { CardProps } from "./card.types";
import styles from "./card.module.css";

const Card: React.FC<CardProps> = ({
  title,
  description,
  imageUrl,
  onClick,
  children,
}) => (
  <div className={styles.card} onClick={onClick}>
    {imageUrl && (
      <img src={imageUrl} alt={title} className={styles.card__Image} />
    )}
    <h3 className={styles.card__Title}>{title}</h3>
    {description && (
      <p className={`${styles.card__Description}`}>{description}</p>
    )}
    {children}
  </div>
);

export default Card;
