"use client";

import Carousel from "react-bootstrap/Carousel";
import "./HeroSlider.css";
import { FaPlay } from "react-icons/fa";
import Button from "../Common/Button";

const HeroSlider = () => {
    const movies = [
        {
            id: 1,
            title: "SYSTEM",
            image:
                "/Image/banner1.png",
            category: "#2 in India",
            description: "A privileged prosecutor's bond with a stenographer from a humble background exposes buried injustices, forcing her to..."
        },
        {
            id: 2,
            title: "Tom Clancy's Jack Ryan: Ghost War",
            image: "/Image/banner2.png",
            category: "Trending Now",
            description: "In this film, Jack Ryan is pulled back into espionage when a mission reveals a deadly conspiracy.He teams with CIA and..."
        },
        {
            id: 3,
            title: "The Mummy",
            image:
                "/Image/banner3.png",
            category: "Top Rated",
            description: "A journalist's daughter vanishes in the desert. Eight years later, she returns-but what should be a joyful reunion turns..."
        },
    ];

    return (
        <Carousel fade indicators={true}>
            {movies.map((movie) => (
                <Carousel.Item key={movie.id}>
                    <div className="hero-slide" style={{ backgroundImage: `url(${movie.image})` }} >
                        <div className="overlay">
                            <div className="hero-content">
                                <p className="rank">{movie.category}</p>
                                <h1>{movie.title}</h1>
                                <p>{movie.description}</p>
                                <div className="hero-buttons">
                                    <button className="watch-btn">
                                        <FaPlay /> Watch Now
                                    </button>
                                    <Button className="info-btn" name="More Info"/>
                                </div>
                            </div>
                        </div>
                    </div>
                </Carousel.Item>
            ))}
        </Carousel>
    );
};

export default HeroSlider;