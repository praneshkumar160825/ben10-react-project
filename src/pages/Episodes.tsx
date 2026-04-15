import ep1 from "../assets/ep/ep1.jpg";
import ep2 from "../assets/ep/ep2.jpg";
import ep3 from "../assets/ep/ep3.jpg";
import ep4 from "../assets/ep/ep4.jpg";
import ep5 from "../assets/ep/ep5.jpg";
import ep6 from "../assets/ep/ep6.jpg";

function Episodes() {

  const episodes = [
    {
      title: "Episode 1: And Then There Were 10",
      desc: "Ben discovers the Omnitrix and transforms for the first time.",
      img: ep1
    },
    {
      title: "Episode 2: Washington B.C.",
      desc: "Ben fights enemies in the capital city.",
      img: ep2
    },
    {
      title: "Episode 3: The Krakken",
      desc: "A giant sea monster attacks and Ben must stop it.",
      img: ep3
    },
    {
      title: "Episode 4: Permanent Retirement",
      desc: "Ben battles dangerous criminals once again.",
      img: ep4
    },
    {
      title: "Episode 5: Hunted",
      desc: "A bounty hunter tracks Ben and his Omnitrix.",
      img: ep5
    },
    {
      title: "Episode 6: Tourist Trap",
      desc: "Ben fights enemies in a tourist attraction.",
      img: ep6
    },
  ];

  return (
    <div className="container mt-5 text-light">
      <h2 className="text-center mb-5">Episodes 🎬</h2>

      <div className="row">
        {episodes.map((ep, index) => (
          <div className="col-md-4 col-sm-6 mb-4" key={index}>

            <div className="episode-card">

              {/* IMAGE */}
              <img src={ep.img} alt={ep.title} />

              {/* OVERLAY */}
              <div className="overlay">
                <h5>{ep.title}</h5>
                <p>{ep.desc}</p>
              </div>

            </div>

          </div>
        ))}
      </div>
    </div>
  );
}

export default Episodes;