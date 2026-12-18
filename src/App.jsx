import { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [roast, setRoast] = useState("");
  const [loading, setLoading] = useState(false);

  const roasts = [
    "intha name vechuruka person kandipa oru 9 tha",
    "intha peruku rasipalan solla mudiyathu sutha muditu poo",
    "Ithu oru peru pundainu vanthu ithula podura",
    "riverla irukura meenukku peru kenda unaku rasipalan venumada punda",
    "intha thayoliku ella rasipalan sollonuma , ellam en nera punda",
    "intha link la poi paruga https://share.google/3k6lEDjuHnqv5lKhe",
    "intha name vechurukava kenna punda, gotha punda, kirruku punda, kelattu punda, mental punda, thellaveri punda.",
    "intha name vechurukara peson kandipa oru kaamaatu kuthiyatha irupaga ",
    
  ];

  const revealRoast = () => {
    if (!name.trim()) {
      alert("Please enter your name!");
      return;
    }

    setLoading(true);
    setRoast("");

    setTimeout(() => {
      if (name.trim().toLowerCase() === "kumar") {
        setRoast(
          "Intha Name Vechuruka Personku Nallathu Mattum Tha Nadakkum.."
        );
      } else {
        const randomIndex = Math.floor(
          Math.random() * roasts.length
        );

        setRoast(roasts[randomIndex]);
      }

      setLoading(false);
    }, 1000);
  };

  const reset = () => {
    setName("");
    setRoast("");
  };

  return (
    <div className="app">

      <div className="stars">✦ ✧ ★ ✦ ✧</div>

      <nav>
        <h2>Astrology</h2>
        <span>✨its your day</span>
      </nav>

      <main>

        <div className="moon">🌙</div>

        <p className="small-title">
          ✨ WELCOME TO THE COSMIC WORLD ✨
        </p>

        <h1>
          YOUR <span>HOROSCOPE</span>
        </h1>

        <h3>What Do Your Stars Say About You?</h3>

        <p className="description">
          The universe knows your secrets...
          Enter your name and discover your destiny!
        </p>

        <div className="card">

          <div className="crystal">🔮</div>

          <h2>Discover Your Cosmic Destiny</h2>

          <p>Enter your name below</p>

          <input
            type="text"
            placeholder="✨ Enter your name..."
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setRoast("");
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") revealRoast();
            }}
          />

          <button
            onClick={revealRoast}
            disabled={loading}
          >
            {loading
              ? "Reading Your Stars..."
              : "Let's Discover Your Destiny!"}
          </button>

          {loading && (
            <p className="loading">
              ✨ Consulting the universe...
            </p>
          )}

          {roast && (
            <div className="result">

              <h2>
                🌟 {name}, Your Stars Say...
              </h2>

              <p>{roast}</p>

              <button
                className="again"
                onClick={revealRoast}
              >
                🔄 Want To See Again
              </button>

              <button
                className="reset"
                onClick={reset}
              >
                ✨ Try Another Name
              </button>

            </div>
          )}

        </div>

        <div className="zodiac">
          <span>♈</span>
          <span>♉</span>
          <span>♊</span>
          <span>♋</span>
          <span>♌</span>
          <span>♍</span>
          <span>♎</span>
          <span>♏</span>
          <span>♐</span>
          <span>♑</span>
          <span>♒</span>
          <span>♓</span>
        </div>

      </main>

      <footer>
        Made with lovely ❤️
        <p>The stars never lie... but they definitely roast! 😂</p>
      </footer>

    </div>
  );
}

export default App;