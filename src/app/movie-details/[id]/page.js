"use client";

import Header from "@/Components/Common/Header/Header";
import ShowDetails from "@/Components/ShowMovieDetails/ShowDetails"
import { useParams } from "next/navigation";
const MovieDetails = () => {
    const { id } = useParams();
    return (
        <>
            <Header />
            <ShowDetails id={id} />
        </>
    )
}

export default MovieDetails