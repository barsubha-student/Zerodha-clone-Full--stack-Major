import React from 'react';
function Pricing() {
    return ( 
        <div className="container">
            <div className="row">
            <div className="col-4 p-5">
                <h1 className='fs-4 '>Unbeatable pricing</h1>
                <p className='text-muted'>We pioneered the concept of discount broking and price transparency in India. Flat fees 
                and no hidden charges.</p>
                <a href="#" style={{textDecoration:"none"}}>See Pricing <i class="fa-solid fa-arrow-right-long"></i></a>
            </div>

            <div className="col-8">
                <div className="row mt-4 ms-3" >
                    <div className="col-4 p-4 " >
                        <img src="media/pricing-eq.svg" alt="pricing" style={{width:"60%"}}></img>
                        <p className='text-muted '>Free Acount opening</p>
                    </div>
                    <div className="col-4 p-4">
                        <img src="media/pricing-eq-2.svg" alt="pricing" style={{width:"60%"}}></img>
                        <p className='text-muted'>Free equity deliveryand direct mutual funds</p>
                    </div>
                    <div className="col-4 p-4">
                            <img src="media/other-trades.svg" alt="pricing" style={{width:"60%"}} ></img>
                            <p className='text-muted'>Intraday and F&O</p>
                    </div>
                </div>
            </div>
            </div>
        </div>
     );
}

export default Pricing;