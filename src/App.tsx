import { useState } from "react";
import confetti from "canvas-confetti";
import "./App.css";

const phrases = [
  "No",
  "Are you sure?",
  "Really sure?",
  "Think again!",
  "Last chance!",
  "Surely not?",
  "You might regret this!",
  "Give it another thought!",
  "Are you absolutely certain?",
  "This could be a mistake!",
  "Have a heart!",
  "Don't be so cold!",
  "Change of heart?",
  "Wouldn't you reconsider?",
  "Is that your final answer?",
  "You're breaking my heart ;(",
  "Plsss? :(",
  "I'm gonna cry...",
  "Ok fine, I'll ask again...",
  "No wait, please!",
];

const images = [
  "https://gifdb.com/images/high/cute-love-bear-roses-ou7zho5oosxnpo6k.gif", // 0: Start
  "https://media.tenor.com/Bn88VELdNI8AAAAi/peach-goma.gif",                 // 1: Shocked/Sad
  "https://media.tenor.com/AmYT183fTkwAAAAi/cute-sad.gif",                    // 2: Pleading
  "https://media.tenor.com/4k7kS5h0SgMAAAAi/mocha-bear.gif",                 // 3: Crying
  "https://media.tenor.com/VPCccX0jZ0AAAAi/cat-peach.gif",                    // 4: Angry/Frustrated
  "https://media.tenor.com/J7t6lj5vAAwAAAAi/sad-bear.gif",                    // 5: Depressed
];

export default function Page() {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);

  const [currentImage, setCurrentImage] = useState(images[0]);

  const handleNoClick = () => {
    setNoCount(noCount + 1);
    const randomIndex = Math.floor(Math.random() * (images.length - 1)) + 1;
    setCurrentImage(images[randomIndex]);
  };

  const handleYesClick = () => {
    setYesPressed(true);
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff4757', '#ff6b81', '#ffffff', '#f6d365']
    });
  };

  const getNoButtonText = () => {
    return phrases[Math.min(noCount, phrases.length - 1)];
  };

  // Floating hearts background
  const renderHearts = () => {
    const hearts = [];
    for (let i = 0; i < 20; i++) {
      const left = Math.random() * 100;
      const animationDuration = Math.random() * 5 + 5;
      const delay = Math.random() * 5;
      hearts.push(
        <div
          key={i}
          className="floating-heart"
          style={{
            left: `${left}%`,
            animationDuration: `${animationDuration}s`,
            animationDelay: `${delay}s`
          }}
        >
          &hearts;
        </div>
      );
    }
    return <div className="hearts-container">{hearts}</div>;
  };

  return (
    <div className="centered-container">
      {renderHearts()}
      <div className="valentine-container">
        {yesPressed ? (
          <>
            <img src="https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif" alt="Bear Kiss" />
            <div className="success-message">Ok yay!!!</div>
            <div style={{ marginTop: '1rem', color: '#555', fontFamily: 'Nunito' }}>
              I knew you would say yes! ❤️
            </div>

            <button
              className="yes-button"
              style={{ marginTop: '2rem', fontSize: '1rem' }}
              onClick={() => window.location.reload()}
            >
              Reset
            </button>
          </>
        ) : (
          <>
            <img
              src={currentImage}
              alt="Cute bear reactions"
              style={{ transition: 'all 0.3s ease' }}
            />
            <h1 className="text-container">Will you be my Valentine?</h1>
            <div className="button-container">
              <button
                className="yes-button"
                style={{ fontSize: noCount * 20 + 16, transition: 'all 0.2s ease' }}
                onClick={handleYesClick}
              >
                Yes
              </button>

              <button onClick={handleNoClick} className="no-button">
                {getNoButtonText()}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
