import React from "react";
import { Carousel, ConfigProvider } from "antd";
import Image from "next/image";
import {
  slide1,
  slide2,
  slide3,
  slide4,
  slide5,
  slide6,
} from "@/shared/assets/images";

const Slider = () => {
  const contentStyle: React.CSSProperties = {
    margin: "90px 0 0 0",
    height: "400px",
    color: "#fff",
    lineHeight: "400px",
  };
  const contentStyleMobile: React.CSSProperties = {
    margin: "0",
    height: "400px",
    color: "#fff",
    lineHeight: "400px",
  };

  const slides = [slide1, slide2, slide3, slide4, slide5, slide6];

  return (
    <>
      <div className="lg:block hidden" style={contentStyle}>
        <ConfigProvider
          theme={{
            components: {
              Carousel: {
                arrowSize: 40,
              },
            },
          }}
        >
          <Carousel
            autoplay
            autoplaySpeed={4000}
            style={{ height: "400px" }}
            arrows
            infinite={true}
            slidesToShow={2}
            responsive={[
              { breakpoint: 2000, settings: { slidesToShow: 2 } },
              { breakpoint: 800, settings: { slidesToShow: 1 } },
            ]}
          >
            {slides.map((slide, index) => (
              <div key={index}>
                <Image
                  className="h-100 object-cover"
                  src={slide}
                  alt={`salwa store ${index + 1}`}
                />
              </div>
            ))}
          </Carousel>
        </ConfigProvider>
      </div>
      <div className="lg:hidden block" style={contentStyleMobile}>
        <ConfigProvider
          theme={{
            components: {
              Carousel: {
                arrowSize: 40,
              },
            },
          }}
        >
          <Carousel
            autoplay
            autoplaySpeed={4000}
            style={{ height: "400px" }}
            arrows
            infinite={true}
            slidesToShow={1}
          >
            {slides.map((slide, index) => (
              <div key={index}>
                <Image
                  className="h-100 object-cover"
                  src={slide}
                  alt={`salwa store ${index + 1}`}
                />
              </div>
            ))}
          </Carousel>
        </ConfigProvider>
      </div>
    </>
  );
};

export default Slider;
