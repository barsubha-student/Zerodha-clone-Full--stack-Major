import React from 'react';
function Award() {
    return (  
        <div className="container mt-5 ">
            <div className="row">
                <div className="col-lg-6 col-sm-12 p-5">
                    <img src="media/largestBroker.svg" alt="Award"></img>
                </div>
                <div className="col-lg-6 col-sm-12 p-5 mt-3">
                    <h1>Learest stoke broker in India</h1>
                    <p className='mb-5'>2+ million Zerodha clients contribute to over 15% of all reatil order volumes in india daily
                        by trading and investing in:
                    </p>

                    <div className="row">
                        <div className="col-6">
                        <ul>
                            <li>Fetures and Options</li>
                            <li>Commodify derivatives</li>
                            <li>Currency dericatives</li>
                        </ul>
                        </div>
                        <div className="col-6">
                        <ul>
                            <li>Stokes & IPOs</li>
                            <li>Direct mutual funds</li>
                            <li>Bonds and Grow</li>
                        </ul>
                        </div>
                    </div>
                    <img src="media/pressLogos.png" alt="Logo" style={{width:"90%"}}></img>
                </div>
                
            </div>
        </div>
    );
}

export default Award;