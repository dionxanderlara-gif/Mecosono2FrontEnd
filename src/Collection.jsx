
import { useState } from "react";

import HERSTORY from "./assets/HERSTORY.jpg";
import SCINTILLATE from "./assets/SCINTILLATE-SOUND-OF-YOUTH.jpg";
import PASSAGES from "./assets/PASSAGES.jpg";
import VIA_ROMANA from "./assets/VIA-ROMANA.jpg";
import APERITIFS from "./assets/APERITIFS.jpg";
import MISTY_NIGHTS from "./assets/MISTY-NIGHTS.jpg";
import FABLES from "./assets/FABLES.jpg";
import ODYSSEY from "./assets/ODYSSEY.jpg";
import BALIK_TANAW from "./assets/BALIK-TANAW.jpg";
import NEW_BEGINNINGS from "./assets/NEW-BEGINNINGS.jpg";
import CADENZA from "./assets/CADENZA.jpg";
import HALIGI from "./assets/HALIGI.jpg";
import LEGATO from "./assets/LEGATO.jpg";
import SWEET_LIKE_CHERRY from "./assets/SWEET-LIKE-CHERRY.jpg";
import SINAG from "./assets/SINAG.jpg";
import LIWANAG from "./assets/LIWANAG_MECOSONO.jpg";

function Collection() {

  const collections = [
    {
      id: 1,
      title: "HERSTORY",
      image: HERSTORY,
      description:
        "Throughout history, women have fought to be heard—and now, their voices take center stage.",
      details:
        "A MECOSONO production in celebration of Women's Month."
    },
    {
      id: 2,
      title: "SCINTILLATE",
      image: SCINTILLATE,
      description:
        "Discover a collection of music, stories, and unforgettable performances.",
      details:
        "Experience the sounds and moments that bring every collection to life."
    },

    {
      id: 3,
      title: "PASSAGES",
      image: PASSAGES,
      description: "Explore the PASSAGES collection.",
      details: "Discover the stories behind this collection."
},
{
      id: 4,
      title: "VIA ROMANA",
      image: VIA_ROMANA,
      description: "Explore the VIA ROMANA collection.",
      details: "Discover the stories behind this collection."
},
{
      id: 5,
      title: "APERITIFS",
      image: APERITIFS,
      description: "Explore the APERITIFS collection.",
      details: "Discover the stories behind this collection."
},
{
      id: 6,
      title: "MISTY NIGHTS",
      image: MISTY_NIGHTS,
      description: "Explore the MISTY NIGHTS collection.",
      details: "Discover the stories behind this collection."
},
{
      id: 7,
      title: "FABLES",
      image: FABLES,
      description: "Explore the FABLES collection.",
      details: "Discover the stories behind this collection."
},
{
      id: 8,
      title: "ODYSSEY",
      image: ODYSSEY,
      description: "Explore the ODYSSEY collection.",
      details: "Discover the stories behind this collection."
},
{
      id: 9,
      title: "BALIK TANAW",
      image: BALIK_TANAW,
      description: "Explore the BALIK TANAW collection.",
      details: "Discover the stories behind this collection."
},
{
      id: 10,
      title: "NEW BEGINNINGS",
      image: NEW_BEGINNINGS,
      description: "Explore the NEW BEGINNINGS collection.",
      details: "Discover the stories behind this collection."
},
{
      id: 11,
      title: "CADENZA",
      image: CADENZA,
      description: "Explore the CADENZA collection.",
      details: "Discover the stories behind this collection."
},
{
  id: 12,
  title: "HALIGI",
  image: HALIGI,
  description: "Explore the HALIGI collection.",
  details: "Discover the stories behind this collection."
},
{
  id: 13,
  title: "LEGATO",
  image: LEGATO,
  description: "Explore the LEGATO collection.",
  details: "Discover the stories behind this collection."
},
{
  id: 14,
  title: "SWEET LIKE CHERRY",
  image: SWEET_LIKE_CHERRY,
  description: "Explore the SWEET LIKE CHERRY collection.",
  details: "Discover the stories behind this collection."
},
{
  id: 15,
  title: "SINAG",
  image: SINAG,
  description: "Explore the SINAG collection.",
  details: "Discover the stories behind this collection."
},
{
  id: 16,
  title: "LIWANAG",
  image: LIWANAG,
  description: "Explore the LIWANAG collection.",
  details: "Discover the stories behind this collection."
}

  ];

  const [flippedCards, setFlippedCards] = useState([]);

  function handleFlip(id) {
    setFlippedCards((previous) =>
      previous.includes(id)
        ? previous.filter((cardId) => cardId !== id)
        : [...previous, id]
    );
  }

  return (
    <>

      <main className="collection">

        <h1 className="page-title text-5xl">
          Our Collections
        </h1>

      <div className="carousel">
        <div className="track">
          <div className="item"><img src="src/assets/HERSTORY.jpg" alt="1" /></div>
          <div className="item"><img src="src/assets/SCINTILLATE-SOUND-OF-YOUTH.jpg" alt="2" /></div>
          <div className="item"><img src="src/assets/PASSAGES.jpg" alt="3" /></div>
          <div className="item"><img src="src/assets/VIA-ROMANA.jpg" alt="4" /></div>
          <div className="item"><img src="src/assets/APERITIFS.jpg" alt="5" /></div>
          <div className="item"><img src="src/assets/MISTY-NIGHTS.jpg" alt="6" /></div>
          <div className="item"><img src="src/assets/FABLES.jpg" alt="7" /></div>
          <div className="item"><img src="src/assets/ODYSSEY.jpg" alt="8" /></div>
          <div className="item"><img src="src/assets/BALIK-TANAW.jpg" alt="9" /></div>
          <div className="item"><img src="src/assets/NEW-BEGINNINGS.jpg" alt="10" /></div>
          <div className="item"><img src="src/assets/CADENZA.jpg" alt="11" /></div>
          <div className="item"><img src="src/assets/HALIGI.jpg" alt="12" /></div>
          <div className="item"><img src="src/assets/LEGATO.jpg" alt="13" /></div>
          <div className="item"><img src="src/assets/SWEET-LIKE-CHERRY.jpg" alt="14" /></div>
          <div className="item"><img src="src/assets/SINAG.jpg" alt="15" /></div>
          <div className="item"><img src="src/assets/LIWANAG_MECOSONO.jpg" alt="16" /></div>
          <div className="item"><img src="src/assets/HERSTORY.jpg" alt="1" /></div>
          <div className="item"><img src="src/assets/SCINTILLATE-SOUND-OF-YOUTH.jpg" alt="2" /></div>
          <div className="item"><img src="src/assets/PASSAGES.jpg" alt="3" /></div>
          <div className="item"><img src="src/assets/VIA-ROMANA.jpg" alt="4" /></div>
          <div className="item"><img src="src/assets/APERITIFS.jpg" alt="5" /></div>
          <div className="item"><img src="src/assets/MISTY-NIGHTS.jpg" alt="6" /></div>
          <div className="item"><img src="src/assets/FABLES.jpg" alt="7" /></div>
          <div className="item"><img src="src/assets/ODYSSEY.jpg" alt="8" /></div>
          <div className="item"><img src="src/assets/BALIK-TANAW.jpg" alt="9" /></div>
          <div className="item"><img src="src/assets/NEW-BEGINNINGS.jpg" alt="10" /></div>
          <div className="item"><img src="src/assets/CADENZA.jpg" alt="11" /></div>
          <div className="item"><img src="src/assets/HALIGI.jpg" alt="12" /></div> 
          <div className="item"><img src="src/assets/LEGATO.jpg" alt="13" /></div>
          <div className="item"><img src="src/assets/SWEET-LIKE-CHERRY.jpg" alt="14" /></div>
          <div className="item"><img src="src/assets/SINAG.jpg" alt="15" /></div>
          <div className="item"><img src="src/assets/LIWANAG_MECOSONO.jpg" alt="16" /></div>
        </div>
      </div>

    

<div className="collection-intro">
  <p>
    A CURATED SELECTION OF MUSIC, STORIES
    AND EXPERIENCES.
  </p>
  <p>
    DISCOVER THE WORLD OF MECOSONO.
  </p>
  <p>
    facere. prodere. animare.
  </p>
</div>

      

        <div className="collection-grid">

          {collections.map((item) => (

            <div
              className={`flip-card ${
                flippedCards.includes(item.id) ? "flipped" : ""
              }`}
              key={item.id}
              onClick={() => handleFlip(item.id)}
            >

              <div className="flip-card-inner">

                <div className="flip-card-front">
                  <img src={item.image} alt={item.title} />
                </div>

                <div className="flip-card-back">
                  <h2>{item.title}</h2>
                  <div className="description-divider"></div>
                  <p>{item.description}</p>
                  <p>{item.details}</p>
                  <p className="flip-hint">
                    CLICK TO RETURN
                  </p>
                </div>

              </div>

            </div>

          ))}

        </div>

      </main>
    </>
  );
}

export default Collection;
