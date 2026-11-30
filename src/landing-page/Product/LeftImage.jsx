import React from 'react';
function LeftImage({img,heading,test}) {
    return ( 
        <div className="container">
            <div className="row mb-5">
                <div className="col-6 mt-5 ms-5">
                    <img src={img} alt="lefthalf-image"></img>
                </div>
                <div className="col-4 mt-5 p-5">
                    <h1 className='fs-2 text-muted'>{heading}</h1>
                    <p className='fs-6 text-muted' style={{lineHeight:"1.7rem"}} >{test}</p>
                    <a href="#" className='me-5'>Try Demo <i class="fa-solid fa-arrow-right"></i></a>
                    <a href="#" className=''>Learn More <i class="fa-solid fa-arrow-right"></i></a>

                    <a href="#" className='me-4 ' style={{marginTop:"1rem",display:"inline-block"}}><img src="media/google.svg" alt="Google-play-store"></img></a>
                    <a href="#"><img src="media/appStore.svg" alt="App-store"></img></a>

                </div>
            </div>
        </div>
     );
}

export default LeftImage;