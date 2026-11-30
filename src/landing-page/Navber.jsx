import { Link } from "react-router-dom";
function Navbar() {
  return (
    <nav className="navbar navbar-expand-md  border-bottom" style={{backgroundColor:"#fff", height:"5rem"}}>
      <div className="container-fluid">

        <Link className="navbar-brand ms-5 ps-5" to="/">
            <img src="/media/logo.svg" alt="Logo" style={{width:"25%"}}></img>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse " id="navbarSupportedContent">
          <form className="d-flex ms-auto me-5" role="search">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0 na navber-style pe-5">

            <li className="nav-item me-3 text-muted">
              <Link className="nav-link " to="/Signup">Signup</Link>
            </li>

            <li className="nav-item me-3 text-muted">
              <Link className="nav-link " to="/About">About</Link>
            </li>
            
            <li className="nav-item me-3 text-muted">
              <Link className="nav-link" to="/Product">Products</Link>
            </li>

            <li className="nav-item me-3 text-muted">
              <Link className="nav-link " to="/Pricing">Pricing</Link>
            </li>

            <li className="nav-item me-3 text-muted">
              <Link className="nav-link " to="/Supports">Support</Link>
            </li>
            <div className="fs-5 me-5 mt-1 text-muted">
            <i class="fa-solid fa-bars"></i>
            </div>
          </ul>
          </form>
        </div>
      </div>
      
    </nav>
  );
}

export default Navbar;
