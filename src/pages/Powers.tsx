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
function Powers() {

  const powers = [
    { name: "Heatblast 🔥", power: "Fire Control", desc: "Shoots fireballs and flies using flames.", img: heatblast },
    { name: "Four Arms 💪", power: "Super Strength", desc: "Lifts heavy objects and wins fights easily.", img: fourarms },
    { name: "XLR8 ⚡", power: "Super Speed", desc: "Moves faster than the eye can see.", img: xlr8 },
    { name: "Diamondhead 💎", power: "Crystal Defense", desc: "Creates sharp crystals for attack & defense.", img: diamond },
    { name: "Ghostfreak 👻", power: "Invisibility", desc: "Becomes invisible and passes through walls.", img: ghostfreak },
    { name: "Upgrade 🤖", power: "Tech Merge", desc: "Combines with machines to upgrade them.", img: upgrade },
    { name: "Ripjaws 🌊", power: "Water Combat", desc: "Swims fast and fights underwater.", img: ripjaws },
    { name: "Stinkfly 🐝", power: "Flight", desc: "Flies and shoots sticky slime.", img: stinkfly },
    { name: "Wildmutt 🐺", power: "Senses", desc: "Tracks enemies using smell and sound.", img: wildmutt },
    { name: "Cannonbolt ⚙️", power: "Rolling Attack", desc: "Turns into a ball and smashes enemies.", img: cannonbolt },
    { name: "Blitzwolfer 🐺", power: "Sonic Howl", desc: "Uses powerful sound waves.", img: blitzwolfer },
    { name: "Snare-oh 🧻", power: "Stretch Body", desc: "Extends body like bandages to trap enemies.", img: snareoh },
    { name: "Frankenstrike ⚡", power: "Electric Power", desc: "Generates electricity and controls tech.", img: frankenstrike },
    { name: "Ditto 👯", power: "Cloning", desc: "Creates multiple copies instantly.", img: ditto },
    { name: "Eye Guy 👁️", power: "Laser Beams", desc: "Shoots beams from multiple eyes.", img: eyeGuy },
  ];

  return (
    <div className="container mt-5 text-light">
      <h2 className="text-center mb-5">Alien Powers ⚡</h2>

      <div className="row">
        {powers.map((alien, index) => (
          <div className="col-md-4 col-sm-6 mb-4" key={index}>
            
            <div className="power-card">

              {/* IMAGE */}
              <img src={alien.img} alt={alien.name} />

              {/* OVERLAY CONTENT */}
              <div className="overlay">
                <h5>{alien.name}</h5>
                <h6>{alien.power}</h6>
                <p>{alien.desc}</p>
              </div>

            </div>

          </div>
        ))}
      </div>
    </div>
  );
}

export default Powers;