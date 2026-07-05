import React from 'react'
import SlickSlider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'


export default function SkillList() {

    const settings = {
        dots: true,
        arrow:true,
        infinite: true,
        speed: 1000,
        slidesToShow: 3,
        slidesToScroll: 1, 
        autoplay: true,
        autoplaySpeed: 2000,
    };
    const Slider = SlickSlider.default ? SlickSlider.default : SlickSlider;
  return (
    <>
   <h3>Skill List</h3>
   <Slider {...settings}>
      {/* first skill */}
    <div style={{backgroundColor:'black', color:'white',
         height:'200px', justifyContent:'center', 
         alignItems:'center'}}>
        <h1>HTML</h1>
    </div>
{/* second skill */}
    <div style={{backgroundColor:'black', color:'white',
         height:'200px', justifyContent:'center',
            alignItems:'center'}}>
        <h1>CSS</h1>     
    </div>

    <div style={{backgroundColor:'black', color:'white',
         height:'200px', justifyContent:'center', 
         alignItems:'center'}}>
        <h1>C++</h1>
    </div>
    <div style={{backgroundColor:'black', color:'white',
         height:'200px', justifyContent:'center',
            alignItems:'center'}}>
        <h1>CSS</h1>     
    </div>
    <div style={{backgroundColor:'black', color:'white',
         height:'200px', justifyContent:'center',
            alignItems:'center'}}>
        <h1>CSS</h1>     
    </div>
   </Slider>

    </>
  )
}