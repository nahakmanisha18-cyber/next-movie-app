"use client";

import { useEffect, useState } from "react";
import { getStorageData } from "@/utils/StorageData";
import "./ShowDetails.css";
import { FaPlay } from "react-icons/fa";

const ShowDetails = ({ id }) => {
    const [movie, setMovie] = useState(null);

    useEffect(() => {
        const data = getStorageData();

        const record = data.find(
            (item) => String(item.id) === String(id)
        );

        if (record) {
            setMovie(record);
        }
    }, [id]);

    if (!movie) {
        return <h2>Loading...</h2>;
    }

    return (
        <div
            className="movie-banner"
            style={{
                backgroundImage: `url(${movie.bannerImage})`,
            }}
        >
            <div className="banner-overlay">

                <div className="banner-content">

                    <span className="trending">
                        Trending in {movie.language}
                    </span>

                    <h1>{movie.title}</h1>

                    <p>{movie.description}</p>

                    <div className="banner-buttons">

                        <button className="watch-btn">
                            <FaPlay /> Watch Now
                        </button>

                        <button className="info-btn">
                            More Info
                        </button>

                    </div>

                    <div className="movie-meta">

                        <span>{movie.category}</span>

                        <span>•</span>

                        <span>{movie.year}</span>

                        <span>•</span>

                        <span>{movie.language}</span>

                        <span>•</span>

                        <span>U/A {movie.rating}+</span>

                    </div>

                </div>

            </div>
        </div>
    );
};

export default ShowDetails;