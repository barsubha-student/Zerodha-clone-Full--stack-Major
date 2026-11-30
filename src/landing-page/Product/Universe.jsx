import React from "react";
import "./Universe.css";

function Universe() {
  return (
    <div className="container">
      <div className="row">
        <h1 className="text-center fs-4 text-muted mt-5 mb-3">
          Want to know more about our technology stack? Check out the{" "}
          <a href="#" className="fs-4">
            Zerodha.tech
          </a>
          . blog.
        </h1>

        <h1 className="text-muted mt-5 fs-4 text-center">
          The Zerodha Universe
        </h1>

        <p className="text-center mt-3" style={{ fontSize: "1.2rem" }}>
          Extend your trading and investment experience even further with our
          partner platforms
        </p>
      </div>

      {/* Product section */}
      
    <div className="container mt-5">
  <div className="row universe text-center justify-content-center">

    <div className="col-lg-4 col-md-6 col-12 p-4">
      <a href="#">
        <img src="media/zerodha.png" alt="Zerodha" />
      </a>
      <p>
        Our asset management venture that is creating simple and transparent
        index funds to help you save for your goals.
      </p>
    </div>

    <div className="col-lg-4 col-md-6 col-12 p-4">
      <a href="#">
        <img src="media/sensibull-logo.svg" alt="Sensibull" />
      </a>
      <p>
        Options trading platform that lets you create strategies, analyze
        positions, and examine data points like open interest.
      </p>
    </div>

    <div className="col-lg-4 col-md-6 col-12 p-4">
      <a href="#">
        <img src="media/tijori.svg" alt="Tijori" />
      </a>
      <p>
        Investment research platform that offers detailed insights on
        stocks, sectors, supply chains, and more.
      </p>
    </div>

    <div className="col-lg-4 col-md-6 col-12 p-4">
      <a href="#">
        <img src="media/streakLogo.png" alt="Streak" />
      </a>
      <p>
        Systematic trading platform that allows you to create and backtest
        strategies without coding.
      </p>
    </div>

    <div className="col-lg-4 col-md-6 col-12 p-4">
      <a href="#">
        <img src="media/smallcaseLogo.png" alt="Smallcase" />
      </a>
      <p>
        Thematic investing platform that helps you invest in diversified
        baskets of stocks on ETFs.
      </p>
    </div>

    <div className="col-lg-4 col-md-6 col-12 p-4">
      <a href="#">
        <img src="media/ditto-logo.png" alt="Ditto" />
      </a>
      <p>
        Personalized advice on life and health insurance. No spam and no
        mis-selling.
      </p>
    </div>

  </div>
</div>
    <div className="text-center mt-5 p-5">
    <button className="btn text-center btn-primary fs-4">Sign up For Free</button>
    </div>
    </div>
  );
}

export default Universe;
