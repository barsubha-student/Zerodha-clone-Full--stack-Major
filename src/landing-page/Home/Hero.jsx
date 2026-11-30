import React from 'react';
function Hero() {
    return ( 
        <div>
            <div className="container m-5 mb-5 text-center">
                <div className="row">
                    <img src='Media/homeHero.png' alt="Hero-Image" style={{width:"80vw",height:"50vh"}} className='mb-5'/>
                    <h1 className="mt-5">Invest in everything</h1>
                    <p>Online platfrom to invest in stokes, derivatives, mutual funds, and more</p>
                    <button className='p-2 btn btn-primary fs-5 mb-5' style={{width:"20%",margin:"0 auto", borderRadius:"5px",}}>Signup now</button>
                    
                </div>
            </div>
        </div>
     );
}

export default Hero;
