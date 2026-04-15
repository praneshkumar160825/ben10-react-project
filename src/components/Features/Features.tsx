
  import bg from "..//../assets/features.png";

function Features() {

  const features = [
    { title: "Omnitrix Power ⌚", desc: "Transform into powerful alien heroes instantly." },
    { title: "Super Speed ⚡", desc: "Move faster than anyone using XLR8 powers." },
    { title: "Alien Strength 💪", desc: "Lift heavy objects using Four Arms strength." },
    { title: "Crystal Defense 💎", desc: "Diamondhead provides strong protection." },
    { title: "Fire Attack 🔥", desc: "Heatblast controls fire and destroys enemies." },
    { title: "Invisibility 👻", desc: "Ghostfreak can become invisible anytime." },
    { title: "Underwater 🌊", desc: "Ripjaws dominates in water battles." },
    { title: "Tech Upgrade 🤖", desc: "Upgrade merges with technology to enhance it." },
  ];

  return (
    <div 
      className="features-section"
      style={{
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}
    >

      <div className="container  text-light">

        <h2 className="text-center mb-5">Ben 10 Features 👽</h2>

        <div className="row ">

          {features.map((item, index) => (
            <div className="col-md-6" key={index}>

              
                <h5 className="text-success">{item.title}</h5>
                <p>{item.desc}</p>
              </div>

           
          ))}

        </div>

      </div>
    </div>
  );
}

export default Features;