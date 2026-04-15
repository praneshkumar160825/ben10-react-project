import { useState } from "react";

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

function Aliens() {

  // 🔥 STATE FOR MODAL
  const [selectedAlien, setSelectedAlien] = useState<any>(null);

  const powers = [
    { name: "Heatblast 🔥", power: "Fire Control", desc: "Controls fire and heat energy.", img: heatblast },
    { name: "Four Arms 💪", power: "Super Strength", desc: "Has massive strength and power.", img: fourarms },
    { name: "XLR8 ⚡", power: "Super Speed", desc: "Moves at incredible speed.", img: xlr8 },
    { name: "Diamondhead 💎", power: "Crystal Armor", desc: "Creates crystal weapons and shields.", img: diamond },
    { name: "Ghostfreak 👻", power: "Invisibility", desc: "Can turn invisible and phase through objects.", img: ghostfreak },
    { name: "Upgrade 🤖", power: "Tech Merge", desc: "Can merge with machines and upgrade them.", img: upgrade },
    { name: "Ripjaws 🌊", power: "Water Combat", desc: "Powerful underwater alien.", img: ripjaws },
    { name: "Stinkfly 🐝", power: "Flight + Goo", desc: "Flies and shoots sticky slime.", img: stinkfly },
    { name: "Wildmutt 🐺", power: "Tracking", desc: "Has strong senses like smell and hearing.", img: wildmutt },
    { name: "Cannonbolt ⚙️", power: "Rolling Attack", desc: "Turns into a powerful rolling ball.", img: cannonbolt },
    { name: "Blitzwolfer 🐺", power: "Sonic Howl", desc: "Uses powerful sound waves.", img: blitzwolfer },
    { name: "Snare-oh 🧻", power: "Wrap Attack", desc: "Wraps enemies like a mummy.", img: snareoh },
    { name: "Frankenstrike ⚡", power: "Electric Power", desc: "Controls electricity.", img: frankenstrike },
    { name: "Ditto 👯", power: "Cloning", desc: "Creates multiple copies.", img: ditto },
    { name: "Eye Guy 👁️", power: "Multi Vision", desc: "Shoots beams from multiple eyes.", img: eyeGuy },
  ];

  return (
    <div className="container mt-5 text-light">
      <h1 className="text-center mb-4">Aliens 👽</h1>

      <div className="row">
        {powers.map((alien, index) => (
          <div className="col-md-4 col-sm-6 mb-4" key={index}>

            {/* 🔥 CLICKABLE CARD */}
            <div
              className="card bg-dark text-light p-3 h-100 text-center"
              style={{ cursor: "pointer" }}
              onClick={() => setSelectedAlien(alien)}
            >
              <img
                src={alien.img}
                alt={alien.name}
                className="img-fluid mb-3"
                style={{ height: "150px", objectFit: "contain" }}
              />

              <h5>{alien.name}</h5>
            </div>

          </div>
        ))}
      </div>

      {/* 🔥 MODAL */}
      {selectedAlien && (
        <>
          <div className="modal fade show d-block">
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content bg-dark text-light">

                <div className="modal-header">
                  <h5>{selectedAlien.name}</h5>
                  <button
                    className="btn-close btn-close-white"
                    onClick={() => setSelectedAlien(null)}
                  ></button>
                </div>

                <div className="modal-body text-center">
                  <img
                    src={selectedAlien.img}
                    className="img-fluid mb-3"
                    style={{ maxHeight: "200px" }}
                  />

                  <h6 className="text-success">{selectedAlien.power}</h6>
                  <p>{selectedAlien.desc}</p>
                </div>

                <div className="modal-footer">
                  <button
                    className="btn btn-success"
                    onClick={() => setSelectedAlien(null)}
                  >
                    Close
                  </button>
                </div>

              </div>
            </div>
          </div>

          {/* 🔥 BACKDROP */}
          <div
            className="modal-backdrop fade show"
            onClick={() => setSelectedAlien(null)}
          ></div>
        </>
      )}
    </div>
  );
}

export default Aliens;