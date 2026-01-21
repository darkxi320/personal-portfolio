import React, { Component } from 'react';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

class Testimonial extends Component {
    render() {
        const settings = {
            dots: false,
            infinite: true,
            arrows: true,
            fade: true,
            speed: 500,
            slidesToShow: 1,
            slidesToScroll: 1,
            centerPadding: 30,
            focusOnSelect: false,
            responsive: [
                {
                    breakpoint: 1024,
                    settings: {
                        slidesToShow: 1,
                        slidesToScroll: 1,
                        infinite: true,
                        dots: true
                    }
                },
                {
                    breakpoint: 600,
                    settings: {
                        slidesToShow: 1,
                        slidesToScroll: 2,
                        initialSlide: 2
                    }
                },
                {
                    breakpoint: 480,
                    settings: {
                        slidesToShow: 1,
                        slidesToScroll: 1
                    }
                }
            ]
        };
        return (
            <div className="testimonial-area">
                <div className="container">
                    <div className="testimonial-active">
                        <div className="testimonial-wrap">
                            <Slider {...settings}>
                                <div className="testimonial-item">
                                    <div className="testimonial-content">
                                        <div className="testimonial-img">
                                            <img src='images/testimonial/fisk.webp' alt="" />
                                        </div>
                                        <div className="testimonial-content">
                                            <h4>Karen Papanyan</h4>
                                            <span>CEO Fiskaren</span>
                                            <p>Working with Muhammad was a great experience. He understood our requirements clearly and delivered a well-structured, high-quality solution on time. Communication was smooth throughout the project.</p>
                                        </div>
                                        <div className="testimonial-icon">
                                            <i className="fi flaticon-right-quote"></i>
                                        </div>
                                    </div>
                                </div>
                                <div className="testimonial-item">
                                    <div className="testimonial-content">
                                        <div className="testimonial-img">
                                            <img src='images/testimonial/skn-on.avif' alt="" />
                                        </div>
                                        <div className="testimonial-content">
                                            <h4>David</h4>
                                            <span>Owner SKN-ON</span>
                                            <p>Outstanding work on the bundle functionality. The setup was well planned and works seamlessly with the existing store flow. Products are bundled smoothly, pricing rules function correctly, and the overall experience is easy for customers to understand. The solution improved usability and added real value to our store.</p>
                                        </div>
                                        <div className="testimonial-icon">
                                            <i className="fi flaticon-right-quote"></i>
                                        </div>
                                    </div>
                                </div>
                                <div className="testimonial-item">
                                    <div className="testimonial-content">
                                        <div className="testimonial-img">
                                            <img src="images/testimonial/outfitters.webp" alt="" />
                                        </div>
                                        <div className="testimonial-content">
                                            <h4>Hamza</h4>
                                            <span>Manager Development Team Outfitters</span>
                                            <p>Excellent work from start to finish. The project was handled efficiently, with clear updates and a strong focus on usability and performance. We would definitely recommend his services.</p>
                                        </div>
                                        <div className="testimonial-icon">
                                            <i className="fi flaticon-right-quote"></i>
                                        </div>
                                    </div>
                                </div>
                            </Slider>
                        </div>
                    </div>
                </div>
                <div className="white_svg">
                    <svg x="0px" y="0px" viewBox="0 186.5 1920 113.5">
                        <polygon points="0,300 655.167,210.5 1432.5,300 1920,198.5 1920,300 "></polygon>
                    </svg>
                </div>
            </div>




        );
    }
}

export default Testimonial;