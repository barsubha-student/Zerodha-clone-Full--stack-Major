import React from 'react';
function Right({img,heading,test}) {
    return ( 
        <div className="container">
            <div className="row ">
                
                <div className="col-5  p-5 mb-5 ms-5" style={{display:"flex", alignItems:"center"}}>
                    <div className='mt-5' >
                    <h1 className='fs-2 text-muted'>{heading}</h1>
                    <p className='fs-6 text-muted' style={{lineHeight:"1.7rem"}} >{test}</p>
                    <a href="#">Learn More <i class="fa-solid fa-arrow-right"></i></a>
                    </div>
                </div>

                <div className="col-6 ">
                    <img src={img} alt="lefthalf-image"></img>
                </div>
            </div>
        </div>
     );
}

export default Right;