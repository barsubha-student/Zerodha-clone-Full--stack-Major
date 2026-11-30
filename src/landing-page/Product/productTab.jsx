import React from 'react';
import Hero from './Hero';
import RightImage from './RightImage';
import Universe from './Universe';
import LeftImage from './LeftImage';

function ProductTab() {
    return ( 
        <>
        <Hero/>
        <LeftImage img="media/kite.png"
        heading="Kite"
        test="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices."
        showDemo={true}
        showLearnMore={true}
        />

        <RightImage img="media/console.png"
        heading="Console"
        test="The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations."/>
        
        <LeftImage img="media/products-coin.png"
        heading="Coin"
        test="Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices."/>
        
        <RightImage img="media/varsity.png"
        heading="Varcity Mobile"
        test="An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go."/>
        
        <LeftImage img="media/landing.svg"
        heading="Kite Connect API"
        test="Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase."/>
        <Universe/>
        </>
     );
}

export default ProductTab;