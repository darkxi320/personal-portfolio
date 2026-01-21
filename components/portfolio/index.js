import React, { useState } from 'react';
import Link from 'next/link'
import PortfolioSingle from '../portfolioSingle'



const Portfolio = () => {

  const [open, setOpen] = React.useState(false);

    function handleClose() {
        setOpen(false);
    }

    const [state,setState] = useState({})

    const handleClickOpen = (item) =>{
        setOpen(true);
        setState(item)
    }


  const portfolio = [
      {
        Id:"1",
        heading:"Napoleon",
        subHeading:"Shopify Plus",
        authorName:'Napoleon MENA Region',
        date:'20 Jan 2026',
        videosId:'LUSa3yRTB9A',
        pImg1:'images/protfolio/Napoleon.png',
        pImg2:'images/protfolio/Napoleon-2.png',
        pImg3:'images/protfolio/Napoleon-4.png',
        vedio:"",
        des:'This project involved the design and development of the Napoleon MENA eCommerce store using Shopify. The goal was to create a clear, user friendly shopping experience for a large product catalog while maintaining strong brand consistency. The store was built with a responsive layout, structured navigation, and well organized product pages to make browsing and purchasing easy across all devices. Performance, usability, and visual clarity were prioritized to support customer engagement and conversions.'
    },
      {
        Id:"2",
        heading:"Outfitters",
        subHeading:"Shopify Plus",
        authorName:'Outfitters',
        date:'24 November 2024',
        videosId:'r_hYR53r61M',
        pImg1:'images/protfolio/Outfitters.png',
        pImg2:'images/protfolio/Outfitters-1.png',
        pImg3:'images/protfolio/Outfitters-2.png',
        vedio:"",
        des:'Abstract Art, Landing Page Design, App development, Mobile an Website Design an expert web designer and developer. Contrary to popular belief Lorem Ipsum is not simply random text. It has Design,'
    },
      {
        Id:"3",
        heading:"ByEdit",
        subHeading:"Shopify Basic",
        authorName:'ByEdit MENA',
        date:'20 Feb 2025',
        videosId:'LUSa3yRTB9A',
        pImg1:'images/protfolio/ByEdit.png',
        pImg2:'images/protfolio/Byedit-1.png',
        pImg3:'images/protfolio/Byedit-2.png',
        vedio:"",
        des:'3D Project, Landing Page Design, App development, Mobile an Website Design an expert web designer and developer. Contrary to popular belief Lorem Ipsum is not simply random text. It has Design,'
    },
      {
        Id:"4",
        heading:"Aesop AE",
        subHeading:"Shopify Plus",
        authorName:'AESOP ARAB',
        date:'24 Aug 2024',
        videosId:'r_hYR53r61M',
        pImg1:'images/protfolio/Aesop.png',
        pImg2:'images/protfolio/Aesop-2.png',
        pImg3:'images/protfolio/Aesop-3.png',
        vedio:"",
        des:'Modern BG, Landing Page Design, App development, Mobile an Website Design an expert web designer and developer. Contrary to popular belief Lorem Ipsum is not simply random text. It has Design,'
    },
      {
        Id:"5",
        heading:"Fiskaren",
        subHeading:"Shopify Advance",
        authorName:'Fiskaren NU',
        date:'06 Jan 2025',
        videosId:'LUSa3yRTB9A',
        pImg1:'images/protfolio/Fiskaren.png',
        pImg2:'images/protfolio/fiskaren-1.png',
        pImg3:'images/protfolio/fiskaren-2.png',
        vedio:"",
        des:'Visual Design, Landing Page Design, App development, Mobile an Website Design an expert web designer and developer. Contrary to popular belief Lorem Ipsum is not simply random text. It has Design,'
    },
      {
        Id:"5",
        heading:"SKN-ON",
        subHeading:"Shopify Basic",
        authorName:'Skin Brand UK',
        date:'25 Dec 2025',
        videosId:'r_hYR53r61M',
        pImg1:'images/protfolio/SKN-ON.png',
        pImg2:'images/protfolio/skn-on-2.png',
        pImg3:'images/protfolio/skn-on-1.png',
        vedio:"",
        des:'Product Design, Landing Page Design, App development, Mobile an Website Design an expert web designer and developer. Contrary to popular belief Lorem Ipsum is not simply random text. It has Design,'
    },
 
  ]

  return (
    <div className="tp-protfolio-area section-padding">
            <div className="container">
                <div className="col-12">
                    <div className="section-title text-center">
                        <span>Portfolio</span>
                        <h2>Latest Project</h2>
                    </div>
                </div>
                <div className="row">
                    <div className="col-12">
                        <div className="tp-protfolio-item">
                            <div className="row">
                                {portfolio.map((port, prt) => (
                                  <div className="col-lg-4 col-md-6 col-sm-12 custom-grid" key={prt}>
                                      <div className="">
                                          <div className="tp-protfolio-single">
                                              <div className="tp-protfolio-img">
                                                  <img src={port.pImg1} alt=""/>
                                              </div>
                                              <div className="tp-protfolio-text">
                                                  <h2>{port.heading}</h2>
                                                  <span>{port.subHeading}</span>
                                                  <button  onClick={()=> handleClickOpen(port)}>View Work</button>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                                  ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <PortfolioSingle open={open} onClose={handleClose} title={state.heading} doc={state.doc} image1={state.pImg1} image2={state.pImg2} image3={state.pImg3} authorName={state.authorName} videosId={state.videosId} value={state.value} date={state.date}/>

            <div className="white_svg svg_white">
                    <svg x="0px" y="0px" viewBox="0 186.5 1920 113.5">
                        <polygon points="0,300 655.167,210.5 1432.5,300 1920,198.5 1920,300 "></polygon>
                    </svg>
                </div>
        </div>
  );
}

export default Portfolio;