import React, { Component } from 'react';

import Link from 'next/link'

class PricingPlan extends Component {
    render() {
        return (
            <section className="pricing-section section-padding">
                <div className="container">
                    <div className="row">
                        <div className="col col-xs-12">
                            <div className="section-title text-center">
                                <span>Our Pricing</span>
                                <h2>Pricing Table</h2>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col col-xs-12">
                            <div className="pricing-grids">
                                <div className="grid">
                                    <div className="pricing-header">
                                        <div className="circuler-price">
                                            <i className="fi flaticon-verified"></i>
                                        </div>
                                        <p>Theme Customization</p>
                                    </div>
                                    <div className="pricing-body">
                                        <h2><sup>$</sup>10<span>/hr</span></h2>
                                        <ul>
                                            <li>Theme Components Use</li>
                                            <li>Responsive Design</li>
                                            <li>No Custom Sections</li>
                                            <li>24/7 Support</li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="grid">
                                    <div className="pricing-header">
                                        <div className="circuler-price">
                                            <i className="fi flaticon-paint-palette"></i>
                                        </div>
                                        <p>Theme Customization + Custom Sections</p>
                                    </div>
                                    <div className="pricing-body">
                                        <h2><sup>$</sup>15<span>/hr</span></h2>
                                        <ul>
                                            <li>Theme Components Use</li>
                                            <li>Responsive Design</li>
                                            <li>3-5 Custom Sections</li>
                                            <li>24/7 Support</li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="grid">
                                    <div className="pricing-header">
                                        <div className="circuler-price">
                                            <i className="fi flaticon-operator"></i>
                                        </div>
                                        <p>Custom Development</p>
                                    </div>
                                    <div className="pricing-body">
                                        <h2><sup>$</sup>25<span>/hr</span></h2>
                                        <ul>
                                            <li>Store Developed From Scratch From Figma</li>
                                            <li>Responsive Design</li>
                                            <li>Reqiured Apps Will be Installed</li>
                                            <li>End to End Store Development</li>
                                            <li>Priority Support </li>
                                        </ul>
                                    </div>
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
        );
    }
}

export default PricingPlan;