const validateMovie = (data) => {
    let errors = {};

    if (data.title == "") {
        errors.title = "Title is required";
    }

    if (data.description == "") {
        errors.description = "Description is required";
    }

    if (data.category =="") {
        errors.category = "Category is required";
    }

    if (data.rating =="") {
        errors.rating = "Rating is required";
    }

    if (data.year=="") {
        errors.year = "Year is required";
    }

    if (data.language == "") {
        errors.language = "Language is required";
    }

    if (data.movieImage =="") {
        errors.movieImage = "Movie Image URL is required";
    }

    if (data.bannerImage == "") {
        errors.bannerImage = "Banner Image URL is required";
    }

    return errors;
};

export default validateMovie;