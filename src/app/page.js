"use client";
import { useRouter } from "next/navigation"
import HeroSlider from "@/Components/HeroSlider/HeroSlider";
import MovieCard from "@/Components/MovieCard/Card";
import { getStorageData, setStorageData } from "@/utils/StorageData";
import { useEffect, useState } from "react";
import Header from "@/Components/Common/Header/Header";
import Filtering from "@/Components/FilterData/Filtering";

export default function Home() {


  const [movies, setMovies] = useState([])

  const router = useRouter()

  //handle delete 
  const handleDelete = (id) => {
    let movie = movies.filter((item) => item.id !== id)
    setMovies(movie)
    setAllMovies(movie)
    setStorageData(movie)
  }

  //hendle edit
  const handleEdit = (id) => {
    router.push(`/edit-movie/${id}`)
  }

  //handle movie details 
  const handleMovieDetail = (id) => {
    console.log(id)

    router.push(`/movie-details/${id}`)
  }

  //Search 
  const [search, setSearch] = useState("")

  const [allMovies, setAllMovies] = useState([])
  const handleSearch = () => {
    const query = search.toLowerCase().trim();

    if (!query) {
      setMovies(allMovies);
      return;
    }

    const searchData = allMovies.filter(
      (prod) =>
        prod.title.toLowerCase().includes(query) ||
        prod.category.toLowerCase().includes(query) ||
        prod.language.toLowerCase().includes(query)

    );

    setMovies(searchData);
  };

  //filtering by category
  const handleFilter = (category) => {
    if (category === "All") {
      setMovies(allMovies);
      return;
    }

    const filterData = allMovies.filter(
      (movie) => movie.category === category
    );

    setMovies(filterData);
  };

  //shorting
  const handleSort = (value) => {
    let sortedMovies = [...movies];

    if (value === "ratingHigh") {
      sortedMovies.sort((a, b) => b.rating - a.rating);
    }
    else if (value === "ratingLow") {
      sortedMovies.sort((a, b) => a.rating - b.rating);
    }
    else if (value === "yearHigh") {
      // New Movies First
      sortedMovies.sort((a, b) => b.year - a.year);
    }
    else if (value === "yearLow") {
      // Old Movies First
      sortedMovies.sort((a, b) => a.year - b.year);
    }

    setMovies(sortedMovies);
  };

  useEffect(() => {
    const data = getStorageData() || [];
    setMovies(data);
    setAllMovies(data);
  }, []);

  return (
    <>
      <Header search={search} setSearch={setSearch} handleSearch={handleSearch} allMovies={allMovies} setMovies={setMovies} />
      <HeroSlider />
      <Filtering handleFilter={handleFilter} handleSort={handleSort} />
      <MovieCard movies={movies} handleDelete={handleDelete} handleEdit={handleEdit} handleMovieDetail={handleMovieDetail} />
    </>
  );
}
