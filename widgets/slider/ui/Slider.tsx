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
    height: "500px",
    color: "#fff",
    lineHeight: "500px",
  };

  const slides = [slide1, slide2, slide3, slide4, slide5, slide6];

  return (
    <>
      <div style={contentStyle}>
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
            style={{ height: "500px" }}
            arrows
          >
            {slides.map((slide, index) => (
              <div key={index}>
                <Image
                  loading={index === 0 ? "eager" : "lazy"}
                  priority={index === 0}
                  src={slide}
                  alt={`Salwa Store slide ${index + 1}`}
                  className="h-125 object-cover"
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
