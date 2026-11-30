import React from 'react';
function Trust() {
    return ( 
        <div className="container mt-5">
            <div className="row p-5">
                <div className="col-6 p-5 fs-6">
                    <h2 className='mb-5 fs-3'>Trust with confidence</h2>

                    <section>
                    <h3 className='fs-4'>Customer-first always</h3>
                    <p className='mb-3 text-muted'>That's why 1.8+ crore customers trust Zerodha with ~ ₹9 lakh crores of equity investments, making us India’s largest broker; contributing to 15% of daily retail exchange volumes in India.</p>
                    </section>

                    <section>
                    <h3 className='fs-4'>No spam or gimmicks</h3>
                    <p className='mb-3 text-muted'>No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like.
                        <a href="#">Our philosophies.</a>  </p>
                    </section>
                    <section>
                    <h3 className='fs-4'>The Zerodha universe</h3>
                    <p className='mb-3 test-muted'>Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.</p>
                    </section>
                    <section>
                    <h3 className='fs-4'>Do better with money</h3>
                    <p className='mb-5 text-muted'>With initiatives like <a href="#">Nudge</a> and <a href="#">Kill Switch</a>, we don't just facilitate transactions, but actively help you do better with your money.</p>
                    </section>

                </div>
                <div className="col-6 p-5">
                    <img src="media/system.png" alt="ecosystem image" style={{width:"75%"}}></img>
                    <div>
                    <a href="" className='me-5' style={{textDecoration:"none"}}>Explore our Products
                        <span className='ms-2'>
                        <i class="fa-solid fa-arrow-right-long"></i>
                        </span></a>
                    <a href=" " className='ms-5' style={{textDecoration:"none"}}>Try Kite Demo</a>
                    </div>
                </div>
            </div>
        </div>
     );
}

export default Trust;