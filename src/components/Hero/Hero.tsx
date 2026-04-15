import { useNavigate } from "react-router-dom";
import type { JSX } from "react";
import video from "../../assets/ben-10.mp4";

function Hero(): JSX.Element {

    const navigate = useNavigate();

    return (
        <div className="hero-section">

            {/* VIDEO */}
            <video autoPlay loop muted className="hero-video">
                <source src={video} type="video/mp4"/>
            </video>

            {/* CONTENT */}
            <div className="hero-content text-center d-flex align-items-center">
                <div className="container">

                    <h1 className="hero-title">
                        Ben 10 Universe 👽
                    </h1>

                    <p className="hero-subtitle">
                        Transform into powerful aliens and save the world!
                    </p>

                    <div className="hero-buttons">
                        <button 
                            className="btn btn-success me-3"
                            onClick={() => navigate("/aliens")}
                        >
                            Explore Aliens
                        </button>

                        <button 
  className="btn btn-outline-light"
  onClick={() => window.open("https://youtu.be/EICtxN9oVQQ?si=GS-ozAY3t1aIfeka", "_blank")}
>
   Watch Now
</button>
                    </div>

                </div>
            </div>

        </div>
    );
}

export default Hero;