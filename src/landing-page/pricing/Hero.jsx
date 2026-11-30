import React from 'react';
import "./pricing.css";
function Hero() {
    return ( 
        <div className="container">

            <div className="row text-center mt-5 mb-5">
                <h1 className='fs-2 mt-5 p-2 text-muted'>Charges</h1>
                <h2 className='fs-4 text-muted' style={{opacity:"0.5"}}>List of all charges and taxes</h2>
            </div>

            <div className="row mb-5 pricing-img">
                <div className="col-1"></div>
                <div className="col-3 me-5">
                    <img src="media/pricing.svg" alt="price"></img>
                    <h2 className='text-muted'>Free equity delivery</h2>
                    <p className='text-muted'>All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
                </div>
                <div className="col-3 me-5">
                    <img src="media/other-trades.svg" alt="price"></img>
                    <h2 className='text-muted'>Intraday and F&O trades</h2>
                    <p>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
                </div>
                <div className="col-3 mb-5 ">
                    <img src="media/pricing.svg" alt="price"></img>
                    <h2 className='text-muted'>Free direct MF</h2>
                    <p className='text-muted mt-5'>All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
                </div>
            </div>
        </div>
     );
}

export default Hero;