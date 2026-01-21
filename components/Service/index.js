import React, { useState } from 'react';
import ServiceSingle from '../ServiceSingle'
import { Button } from '@mui/material'


const Service = () => {

    const [open, setOpen] = React.useState(false);

    function handleClose() {
        setOpen(false);
    }

    const [state,setState] = useState({
    })

    const handleClickOpen = (item) =>{
        setOpen(true);
        setState(item)
    }
    const service = [
        {
            Id:"1",
            sIcon:"fi flaticon-web-design",
            heading:"Shopify Store Development",
            Simg1:'images/service-single/web-design/img-1.jpg',
            Simg2:'images/service-single/web-design/img-2.jpg',
            Simg3:'images/service-single/web-design/img-3.jpg',
            des:'I build fully functional, scalable Shopify stores tailored to your brand, ensuring smooth performance, clean structure, and a user-friendly shopping experience.'
        },
        {
            Id:"2",
            sIcon:"fi flaticon-laptop",
            heading:"Custom Theme Design & Development",
            Simg1:'images/service-single/development/img-1.jpg',
            Simg2:'images/service-single/development/img-2.jpg',
            Simg3:'images/service-single/development/img-3.jpg',
            des:'I design and develop custom Shopify themes that reflect your brand identity while focusing on responsiveness, speed, and conversion optimization.'
            
        },
        {
            Id:"3",
            sIcon:"fi flaticon-paint-palette",
            heading:"Theme Customization & Enhancements",
            Simg1:'images/service-single/creative/img-1.jpg',
            Simg2:'images/service-single/creative/img-2.jpg',
            Simg3:'images/service-single/creative/img-3.jpg',
            des:'From layout changes to advanced features, I customize existing Shopify themes to improve usability, functionality, and overall visual appeal.'
        },
        {
            Id:"4",
            sIcon:"fi flaticon-smartphone",
            heading:"Responsive Design",
            Simg1:'images/service-single/responsive/img-1.jpg',
            Simg2:'images/service-single/responsive/img-2.jpg',
            Simg3:'images/service-single/responsive/img-3.jpg',
            des:'One way to categorize the activities is in terms of the professional’s area of expertise such as competitive analysis, corporate strategy.'
        },
        {
            Id:"5",
            sIcon:"fi flaticon-verified",
            heading:"Performance & Speed Optimization",
            Simg1:'images/service-single/branding/img-1.jpg',
            Simg2:'images/service-single/branding/img-2.jpg',
            Simg3:'images/service-single/branding/img-3.jpg',
            des:'I optimize Shopify stores for faster loading times and better performance, improving user experience, SEO rankings, and conversion rates.'
        },
        {
            Id:"6",
            sIcon:"fi flaticon-operator",
            heading:"App Integration & Custom Features",
            Simg1:'images/service-single/support/img-1.jpg',
            Simg2:'images/service-single/support/img-2.jpg',
            Simg3:'images/service-single/support/img-3.jpg',
            des:'I integrate trusted Shopify apps and develop custom features to extend store functionality while maintaining performance and stability.'
        },
    ]

    return (
        <div id="service" className="service-area section-padding">
            <div className="borderd"></div>
            <div className="container">
                <div className="col-l2">
                    <div className="section-title section-title2 text-center">
                        <span>What I am Expert In</span>
                        <h2>My Service</h2>
                    </div>
                </div>
                <div className="row">
                    {service.map((serv, srv) => (
                        <div className="col-xl-4 col-lg-6 col-md-6 col-sm-12" key={srv}>
                            <div className="service-section">
                                <div className="services-wrapper">
                                    <div className="services-icon-wrapper">
                                        <div className="service-dot">
                                            <div className="dots"></div>
                                            <div className="dots2"></div>
                                        </div>
                                        <i className={serv.sIcon}></i>
                                    </div>
                                    <div className="service-content">
                                        <h2>{serv.heading}</h2>
                                        <p>{serv.des}</p>
                                        
                                    </div>
                                </div>
                            </div>
                        </div>
                        ))}
                </div>
            </div>
            <div className="white_svg">
                <svg x="0px" y="0px" viewBox="0 186.5 1920 113.5">
                    <polygon points="0,300 655.167,210.5 1432.5,300 1920,198.5 1920,300 "></polygon>
                </svg>
            </div>
            <ServiceSingle open={open} onClose={handleClose} title={state.heading} doc={state.doc} image1={state.Simg1} image2={state.Simg2} image3={state.Simg3}/>
        </div>
    );
}
export default Service;