import { NavLink } from "react-router-dom";

function Footer() {
  return (
    <footer className="py-5 bg-dark text-light mt-5">

      <div className="container">
        <div className="row">

          {/* SECTION 1 */}
          <div className="col-6 col-md-2 mb-3">
            <h5>Pages</h5>
            <ul className="nav flex-column">
              <li><NavLink to="/" className="nav-link p-0 text-light">Home</NavLink></li>
              <li><NavLink to="/aliens" className="nav-link p-0 text-light">Aliens</NavLink></li>
              <li><NavLink to="/powers" className="nav-link p-0 text-light">Powers</NavLink></li>
              <li><NavLink to="/episodes" className="nav-link p-0 text-light">Episodes</NavLink></li>
              <li><NavLink to="/about" className="nav-link p-0 text-light">About</NavLink></li>
            </ul>
          </div>

          {/* SECTION 2 */}
          <div className="col-6 col-md-2 mb-3">
            <h5>Explore</h5>
            <ul className="nav flex-column">
              <li><a href="#" className="nav-link p-0 text-light">Top Aliens</a></li>
              <li><a href="#" className="nav-link p-0 text-light">Best Powers</a></li>
              <li><a href="#" className="nav-link p-0 text-light">Episodes</a></li>
              <li><a href="#" className="nav-link p-0 text-light">Gallery</a></li>
            </ul>
          </div>

          {/* SECTION 3 */}
          <div className="col-6 col-md-2 mb-3">
            <h5>Support</h5>
            <ul className="nav flex-column">
              <li><a href="#" className="nav-link p-0 text-light">Help</a></li>
              <li><a href="#" className="nav-link p-0 text-light">Contact</a></li>
              <li><a href="#" className="nav-link p-0 text-light">Privacy</a></li>
              <li><a href="#" className="nav-link p-0 text-light">Terms</a></li>
            </ul>
          </div>

          {/* NEWSLETTER */}
          <div className="col-md-5 offset-md-1 mb-3">
            <form>
              <h5>Join the Omnitrix ⚡</h5>
              <p>Get updates about aliens and powers 👽</p>

              <div className="d-flex flex-column flex-sm-row gap-2">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter email"
                />
                <button className="btn btn-success">
                  Subscribe
                </button>
              </div>
            </form>
          </div>

        </div>

        {/* BOTTOM */}
        <div className="d-flex flex-column flex-sm-row justify-content-between py-4 my-4 border-top">
          <p>© 2026 Ben 10 Universe 👽</p>

          <div>
            <a href="#" className="text-light me-3">Instagram</a>
            <a href="#" className="text-light">Facebook</a>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;