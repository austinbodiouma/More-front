import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Edit2 } from "lucide-react";
import { Button } from "./ui/button";
import hero2 from "../assets/hero-2.jpg";
import hero3 from "../assets/hero-3.jpg";



const slides = [
    {
        image: hero2,
        title: "Modern Living Spaces",
        description: "Discover the perfect home for your lifestyle."
    },
    {
        image: hero3,
        title: "Premium Real Estate",
        description: "Expertly curated properties in prime locations."
    },

];

function Hero() {
    const [currentSlide, setCurrentSlide] = useState(0);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    };

    useEffect(() => {
        const timer = setInterval(nextSlide, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="hero-slider relative">
            {slides.map((slide, index) => (
                <div
                    key={index}
                    className={`hero-slide ${index === currentSlide ? "active" : ""
                        }`}
                    style={{ backgroundImage: `url(${slide.image})` }}
                >
                    <div className="hero-inner">

                        {/* TOP CONTENT */}
                        <div>
                            {/* <div className="hero-logo">
                                {slide.brand || "Tribal Bistro"}
                            </div> */}

                            {/* <div className="hero-location">
                                📍 Brickwood Apartments, E Church Rd, Westlands, Nairobi
                            </div>

                            <div className="hero-welcome">
                                {slide.description}
                            </div> */}
                        </div>

                        {/* FOOD STRIP */}
                        <div className="hero-food-slider">
                            {slide.foodImages?.map((food, i) => (
                                <div
                                    key={i}
                                    className="food-card"
                                    style={{ backgroundImage: `url(${food})` }}
                                />
                            ))}
                        </div>

                        {/* CTA */}
                        <div className="hero-cta">
                            <span>BISTRO</span>
                            <a href="#">Visit Now</a>
                        </div>

                    </div>
                </div>
            ))}

            {/* NAVIGATION */}
            <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/20 p-3 text-white hover:bg-white/40 transition z-10"
            >
                <ChevronLeft size={28} />
            </button>

            <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/20 p-3 text-white hover:bg-white/40 transition z-10"
            >
                <ChevronRight size={28} />
            </button>

            {/* PAGINATION */}
            <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2 z-10">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`h-3 w-3 rounded-full transition ${index === currentSlide ? "bg-white" : "bg-white/40"
                            }`}
                    />
                ))}
            </div>

            {/* EDIT */}
            <button className="absolute right-4 top-4 z-20 rounded-full bg-white p-2 text-gray-900 shadow-lg hover:bg-gray-100 transition">
                <Edit2 size={20} />
            </button>
        </section>


    );
}

export default Hero;
