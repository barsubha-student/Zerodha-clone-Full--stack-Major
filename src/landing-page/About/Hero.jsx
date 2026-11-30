import React from "react";
import "./hero.css";
function Hero() {
  return (
    <div className="container">
      <div className="row text-center">
        <div className="col-3 "></div>
        <div className="col-7 mb-5">
          <h2 className="mt-5 fs-4 p-5 " style={{ opacity: "0.88" }}>
            We pioneered the discount broking model in India. Now, we are
            breaking ground with our technology
          </h2>
        </div>
      </div>
      <div className="row">
        <div className="col-6 mt-3 p-5 style-l">
          <p>
            We kick-started operations on the 15th of August, 2010 with the goal
            of breaking all barriers that traders and investors face in India in
            terms of cost, support, and technology. We named the company
            Zerodha, a combination of Zero and "Rodha", the Sanskrit word for
            barrier.
          </p>
          <p>
            Today, our disruptive pricing models and in-house technology have
            made us the biggest stock broker in India.
          </p>
          <p>
            Over 1.8+ crore clients place billions of orders every year through
            our powerful ecosystem of investment platforms, contributing over
            15% of all Indian retail trading volumes.
          </p>
        </div>
        <div className="col-6 mt-3 p-5 style-r">
          <p>
            In addition, we run a number of popular open online educational and
            community initiatives to empower retail traders and investors.
          </p>
          <p>
            <a href="#">Rainmatter</a>, our fintech fund and incubator, has
            invested in several fintech startups with the goal of growing the
            Indian capital markets.
          </p>
          <p>
            And yet, we are always up to something new every day. Catch up on
            the latest updates on our <a href="#">blog</a> or see what the media
            is <a href="#">saying about us</a> or learn more about our business
            and product <a href="#">philosophies</a>.
          </p>
        </div>
      </div>
      <div className="row mt-5">
        <div className="col-5">
          <div className="heroProfile">
            <div className="imageHero">
              <img src="media/subha.jpeg" alt="Subha" />
            </div>

            <div className="profileInfo">
              <h2>Subhajit Bar</h2>
              <p>BCA Student | EILLM Kolkata</p>
            </div>
          </div>
        </div>
        <div className="col-6 style-people mb-5">
          <h2 className="ms-5 fs-4 text-muted">People</h2>
          <p className="m-5 mb-3 text-muted">
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade long stint as a trader. Today,
            Zerodha has changed the landscape of the Indian broking industry.
            <br></br>
            <br></br>
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC).<br></br>
            <p className="mt-3 text-muted">Playing basketball is his zen.</p>
          </p>
          <p className="ms-5 trading text-muted">
            Connect on <a herf="#">Homepage</a>/<a href="#">TradingQnA</a>/
            <a herf="#">Twitter</a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
