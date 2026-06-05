"use client";

import Header from "@/Components/Common/Header/Header";
import MovieForm from "@/Components/MovieForm/MovieForm";
import { getStorageData, setStorageData } from "@/utils/StorageData";
import { useRouter } from "next/navigation";


const AddMovie = () => {

    const router = useRouter()
    const addMovie = (data) => {
        let movies = getStorageData()
        movies.push(data)
        setStorageData(movies)

        router.push("/")
    }
    return (
        <>
            <Header />
            <MovieForm addMovie={addMovie} />
        </>
    )
}
export default AddMovie 