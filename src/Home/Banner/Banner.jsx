import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Banner = () => {
  const settings = {
    dots: true, // enable dots
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: false, // hide next/prev arrows (optional)
    appendDots: (dots) => (
      <div className="wrap-slick1-dots p-lr-10">
        <ul> {dots} </ul>
      </div>
    ),
  };

  const slides = [
    {
      bg: "images/slide-05.jpg",
      thumb: "images/thumb-01.jpg",
      caption: "Women’s Wear",
      title: "Women Collection 2018",
      subtitle: "New arrivals",
      link: "product.html",
    },
    {
      bg: "images/slide-06.jpg",
      thumb: "images/thumb-02.jpg",
      caption: "Men’s Wear",
      title: "Men New-Season",
      subtitle: "Jackets & Coats",
      link: "product.html",
    },
    {
      bg: "images/slide-07.jpg",
      thumb: "images/thumb-03.jpg",
      caption: "Men’s Wear",
      title: "Men Collection 2018",
      subtitle: "NEW SEASON",
      link: "product.html",
    },
  ];

  return (
    <section className="section-slide">
      <div className="wrap-slick1 rs2-slick1">
        <Slider {...settings} className="slick1">
          {slides.map((slide, index) => (
            <div
              key={index}
              className="item-slick1 bg-overlay1"
              style={{ backgroundImage: `url(${slide.bg})` }}
              data-thumb={slide.thumb}
              data-caption={slide.caption}
            >
              <div className="container h-full">
                <div className="flex-col-c-m h-full p-t-100 p-b-60 respon5">
                  <div className="layer-slick1">
                    <span className="ltext-202 txt-center cl0 respon2">
                      {slide.title}
                    </span>
                  </div>

                  <div className="layer-slick1">
                    <h2 className="ltext-104 txt-center cl0 p-t-22 p-b-40 respon1">
                      {slide.subtitle}
                    </h2>
                  </div>

                  <div className="layer-slick1">
                    <a
                      href={slide.link}
                      className="flex-c-m stext-101 cl0 size-101 bg1 bor1 hov-btn2 p-lr-15 trans-04"
                    >
                      Shop Now
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default Banner;
