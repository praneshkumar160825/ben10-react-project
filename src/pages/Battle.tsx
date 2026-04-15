import { useState, useEffect } from "react";

import attackSound from "../assets/sound/attack.wav";
import winSound from "../assets/sound/win.wav";
import arena from "../assets/arena.jpg";

import heatblast from "../assets/heatblast.jpg";
import fourarms from "../assets/fourarms.jpg";
import xlr8 from "../assets/xlr8.jpg";
import diamond from "../assets/diamond.jpg";
import ghostfreak from "../assets/ghostfreak.jpg";
import upgrade from "../assets/upgrade.jpg";
import ripjaws from "../assets/ripjaws.jpg";
import stinkfly from "../assets/stinfly.jpg";
import wildmutt from "../assets/wildmutt.jpg";
import cannonbolt from "../assets/cannonbolt.jpg";
import blitzwolfer from "../assets/blitwolfer.jpg";
import snareoh from "../assets/snareoh.jpg";
import frankenstrike from "../assets/frankenstrike.jpg";
import ditto from "../assets/ditto.jpg";
import eyeGuy from "../assets/eyeguy.jpg";

function Battle() {

  const aliens = [
    { name: "Heatblast 🔥", img: heatblast },
    { name: "Four Arms 💪", img: fourarms },
    { name: "XLR8 ⚡", img: xlr8 },
    { name: "Diamondhead 💎", img: diamond },
    { name: "Ghostfreak 👻", img: ghostfreak },
    { name: "Upgrade 🤖", img: upgrade },
    { name: "Ripjaws 🌊", img: ripjaws },
    { name: "Stinkfly 🐝", img: stinkfly },
    { name: "Wildmutt 🐺", img: wildmutt },
    { name: "Cannonbolt ⚙️", img: cannonbolt },
    { name: "Blitzwolfer 🐺", img: blitzwolfer },
    { name: "Snare-oh 🧻", img: snareoh },
    { name: "Frankenstrike ⚡", img: frankenstrike },
    { name: "Ditto 👯", img: ditto },
    { name: "Eye Guy 👁️", img: eyeGuy },
  ];

  const [fighter1, setFighter1] = useState<any>(null);
  const [fighter2, setFighter2] = useState<any>(null);

  const [hp1, setHp1] = useState(100);
  const [hp2, setHp2] = useState(100);

  const [pos1, setPos1] = useState(100);
  const [pos2, setPos2] = useState(600);

  const [action1, setAction1] = useState("");
  const [action2, setAction2] = useState("");

  const [winner, setWinner] = useState<any>(null);

  const attackAudio = new Audio(attackSound);
  const winAudio = new Audio(winSound);

  // 🎮 CONTROLS
  useEffect(() => {
    const handleKey = (e: any) => {

      if (!fighter1 || !fighter2 || winner) return;

      // PLAYER 1
      if (e.key === "a") setPos1(p => p - 20);
      if (e.key === "d") setPos1(p => p + 20);

      if (e.key === "w") {
        if (Math.abs(pos1 - pos2) < 150) {
          setAction1("attack");
          setHp2(h => Math.max(h - 10, 0));
          attackAudio.play();
          setTimeout(() => setAction1(""), 300);
        }
      }

      // PLAYER 2
      if (e.key === "ArrowLeft") setPos2(p => p - 20);
      if (e.key === "ArrowRight") setPos2(p => p + 20);

      if (e.key === "ArrowUp") {
        if (Math.abs(pos1 - pos2) < 150) {
          setAction2("attack");
          setHp1(h => Math.max(h - 10, 0));
          attackAudio.play();
          setTimeout(() => setAction2(""), 300);
        }
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);

  }, [pos1, pos2, fighter1, fighter2, winner]);

  // 🏆 WIN
  useEffect(() => {
    if (hp1 <= 0 && fighter2) {
      setWinner(fighter2);
      winAudio.play();
    } else if (hp2 <= 0 && fighter1) {
      setWinner(fighter1);
      winAudio.play();
    }
  }, [hp1, hp2]);

  // 🎲 RANDOM
  const randomPick = () => {
    const r1 = aliens[Math.floor(Math.random() * aliens.length)];
    const r2 = aliens[Math.floor(Math.random() * aliens.length)];

    setFighter1(r1);
    setFighter2(r2);
    setHp1(100);
    setHp2(100);
    setWinner(null);
  };

  return (
    <div
      className="battle-arena"
      style={{ backgroundImage: `url(${arena})` }}
    >

      <h2 className="text-light text-center pt-3">
        Alien Battle ⚔️
      </h2>

      {/* SELECT */}
      <div className="text-center mt-3">
        <button className="btn btn-success" onClick={randomPick}>
          🎲 Start Battle
        </button>
      </div>

      {/* HEALTH */}
      <div className="hp p1">❤️ {hp1}</div>
      <div className="hp p2">❤️ {hp2}</div>

      {/* PLAYER 1 */}
      {fighter1 && (
        <img
          src={fighter1.img}
          className={`fighter p1 ${action1}`}
          style={{ left: pos1 }}
        />
      )}

      {/* PLAYER 2 */}
      {fighter2 && (
        <img
          src={fighter2.img}
          className={`fighter p2 ${action2}`}
          style={{ left: pos2 }}
        />
      )}

      {/* WINNER */}
      {winner && (
        <h1 className="winner">
          🏆 {winner.name} Wins!
        </h1>
      )}

    </div>
  );
}

export default Battle;