"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { Container, Typography, Box } from "@mui/material";
import travel1 from "../../../../../public/updated/banners/travel-banner-1.png";
import travel2 from "../../../../../public/updated/banners/travel-banner-3.png";
import aeps1 from "../../../../../public/updated/banners/aeps-banner-1 (2).png";
import aeps2 from "../../../../../public/updated/banners/aeps-banner-3.png";
import insuarnce1 from "../../../../../public/updated/banners/insurance-banner-2.png";
import bbpaBanner1 from "../../../../../public/updated/banners/bbps-banner-3.png";
import panCardBanner1 from "../../../../../public/updated/banners/pan-cardbanner-13.png";

const ImageHeroSection = () => {
  const images = [
    aeps1.src,
    travel1.src,
    insuarnce1.src,
    aeps2.src,
    bbpaBanner1.src,
    panCardBanner1.src,
    travel2.src,
  ];

  return (
    <Box>
      <Container maxWidth="lg">
        <Box textAlign="center" mb={2}>
          <Typography variant="h5" fontWeight="bold">
            <span style={{ color: "#ff4081" }}>RizeXpay</span>-{" "}
            <span style={{ fontStyle: "italic", fontWeight: "bold" }}>
              " Empowering Rural BHARAT with Seamless Digital Banking and
              Fintech Solutions "
            </span>
          </Typography>
        </Box>

        {/* Swiper Image Slider */}
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={10}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          style={{ borderRadius: "10px", overflow: "hidden" }}
        >
          {images.map((src, index) => (
            <SwiperSlide key={index}>
              <img
                src={src}
                alt={`slide-${index}`}
                style={{
                  width: "100%", // Ensure full width within the container
                  height: "auto", // Adjust height to your preference
                  objectFit: "cover", // Ensures the image covers the full space
                  borderRadius: "10px",
                }}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </Box>
  );
};

export default ImageHeroSection;
