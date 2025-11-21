import React, { useState } from "react";
import Card from "./Card";

export default function CardList() {
  const [cards, setCards] = useState([
    {
      id: 1,
      title: "Mountain View",
      description: "A beautiful mountain landscape.",
      imageUrl: "https://picsum.photos/300/200?random=1"
    },
    {
      id: 2,
      title: "City Lights",
      description: "Night view of a modern city.",
      imageUrl: "https://picsum.photos/300/200?random=2"
    },
    {
      id: 3,
      title: "Calm Lake",
      description: "A peaceful lake surrounded by trees.",
      imageUrl: "https://picsum.photos/300/200?random=3"
    },
    {
      id: 4,
      title: "Sunny Beach",
      description: "Relaxing view of a sunny beach.",
      imageUrl: "https://picsum.photos/300/200?random=4"
    },
    {
      id: 5,
      title: "Forest Path",
      description: "A walking path inside a deep forest.",
      imageUrl: "https://picsum.photos/300/200?random=5"
    }
  ]);

  return (
    <div style={styles.listContainer}>
      {cards.map((item) => (
        <Card
          key={item.id}
          title={item.title}
          description={item.description}
          imageUrl={item.imageUrl}
        />
      ))}
    </div>
  );
}

const styles = {
  listContainer: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
    justifyContent: "center",
    padding: "20px",
  }
};