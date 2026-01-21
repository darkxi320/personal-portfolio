import React from 'react'
import DefaultModal from '../AboutModal'


const About = (props) => {

    return(
        <section id="about" className="tp-about-section">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-5 col-md-12 col-12">
                        <div className="tp-about-wrap">
                        <div className="tp-about-img">
                            <img src="images/shopify-img.jpg" alt=""/>
                        </div>
                        </div>
                    </div>
                    <div className="col-lg-7 col-md-12 col-12">
                        <div className="tp-about-text">
                        <div className="tp-about-icon">
                            <i className="fi flaticon-web-design"></i>
                        </div>
                        <div className="tp-about-icon-content">
                            <h2>Creative Shopify Expert Turning Ideas into High-Converting Stores</h2>
                            <p>With 3+ years of experience in Shopify development, I specialize in creating custom themes, optimized storefronts, and seamless user journeys. I’ve worked on 15+ national and international projects, delivering clean code, modern UI, and results-driven solutions.
<br></br>
My approach combines creative design thinking with technical expertise, ensuring every store is fast, responsive, and built to convert visitors into customers.</p>
                            {/* <div className="signeture">
                                <span><img src="images/signeture.png" alt=""/></span>
                                <p>Ceo Of Designlab IT</p>
                            </div> */}
                            <DefaultModal buttonClass={'template-btn'}/>
                        </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="white_svg svg_white">
                <svg x="0px" y="0px" viewBox="0 186.5 1920 113.5">
                    <polygon points="0,300 655.167,210.5 1432.5,300 1920,198.5 1920,300 "></polygon>
                </svg>
            </div>
        </section>
    )
}

export default About;