import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import "./MovieForm.css";
import { useState } from 'react';
import generateUniqueId from 'generate-unique-id';
import validateMovie from '@/utils/Validation';

const MovieForm = ({ addMovie }) => {

    const initialState = {
        id: "",
        title: "",
        description: "",
        category: "",
        rating: "",
        year: "",
        language: "",
        movieImage: "",
        bannerImage: "",
    };

    const [inputForm, setInputForm] = useState(initialState);
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;

        setInputForm({
            ...inputForm,
            [name]: value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        let id = generateUniqueId({
            length: 6,
            useLetters: false
        });

        inputForm.id = id;

        const validationErrors = validateMovie(inputForm);

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setErrors({});
        addMovie(inputForm);
        setInputForm(initialState);
    };

    return (
        <>
            <h1 className='text-center mt-5'>Add Movie</h1>

            <Form className="m-5" onSubmit={handleSubmit}>

                {/* Title */}
                <Form.Group as={Row} className="mb-3">
                    <Form.Label column sm="1">
                        Title
                    </Form.Label>

                    <Col sm="11">
                        <Form.Control
                            type="text"
                            placeholder="Title"
                            name="title"
                            value={inputForm.title}
                            onChange={handleChange}
                            isInvalid={!!errors.title}
                        />
                        <p className="error-message">{errors.title}</p>
                    </Col>
                </Form.Group>

                {/* Description */}
                <Form.Group as={Row} className="mb-3">
                    <Form.Label column sm="1">
                        Description
                    </Form.Label>

                    <Col sm="11">
                        <Form.Control
                            type="text"
                            placeholder="Description"
                            name="description"
                            value={inputForm.description}
                            onChange={handleChange}
                            isInvalid={!!errors.description}
                        />
                        <p className="error-message">{errors.description}</p>
                    </Col>
                </Form.Group>

                {/* Rating & Category */}
                <Form.Group as={Row} className="mb-3">

                    <Form.Label column sm="1">
                        Rating
                    </Form.Label>

                    <Col sm="5">
                        <Form.Control
                            type="number"
                            placeholder="Rating"
                            name="rating"
                            value={inputForm.rating}
                            onChange={handleChange}
                            isInvalid={!!errors.rating}
                        />
                        <p className="error-message">{errors.rating}</p>
                    </Col>

                    <Form.Label column sm="1">
                        Category
                    </Form.Label>

                    <Col sm="5">
                        <Form.Select
                            name="category"
                            value={inputForm.category}
                            onChange={handleChange}
                            isInvalid={!!errors.category}
                        >
                            <option value="">Select Category</option>
                            <option value="Action">Action</option>
                            <option value="Comedy">Comedy</option>
                            <option value="Drama">Drama</option>
                            <option value="Horror">Horror</option>
                            <option value="Thriller">Thriller</option>
                            <option value="Crime">Crime</option>
                        </Form.Select>
                        <p className="error-message">{errors.category}</p>
                    </Col>

                </Form.Group>

                {/* Year & Language */}
                <Form.Group as={Row} className="mb-3">

                    <Form.Label column sm="1">
                        Year
                    </Form.Label>

                    <Col sm="5">
                        <Form.Control
                            type="number"
                            placeholder="Year"
                            name="year"
                            value={inputForm.year}
                            onChange={handleChange}
                            isInvalid={!!errors.year}
                        />
                        <p className="error-message">{errors.year}</p>
                    </Col>

                    <Form.Label column sm="1">
                        Language
                    </Form.Label>

                    <Col sm="5">
                        <Form.Control
                            type="text"
                            placeholder="Language"
                            name="language"
                            value={inputForm.language}
                            onChange={handleChange}
                            isInvalid={!!errors.language}
                        />
                        <p className="error-message">{errors.language}</p>
                    </Col>

                </Form.Group>

                {/* Movie Image */}
                <Form.Group as={Row} className="mb-3">
                    <Form.Label column sm="1">
                        Poster
                    </Form.Label>

                    <Col sm="11">
                        <Form.Control
                            type="text"
                            placeholder="Movie Poster URL"
                            name="movieImage"
                            value={inputForm.movieImage}
                            onChange={handleChange}
                            isInvalid={!!errors.movieImage}
                        />
                        <p className="error-message">{errors.movieImage}</p>
                    </Col>
                </Form.Group>

                {/* Banner Image */}
                <Form.Group as={Row} className="mb-3">
                    <Form.Label column sm="1">
                        Banner
                    </Form.Label>

                    <Col sm="11">
                        <Form.Control
                            type="text"
                            placeholder="Banner Image URL"
                            name="bannerImage"
                            value={inputForm.bannerImage}
                            onChange={handleChange}
                            isInvalid={!!errors.bannerImage}
                        />
                        <p className="error-message">{errors.bannerImage}</p>
                    </Col>
                </Form.Group>

                <div className="text-center">
                    <button type="submit" className="add-btn">
                        Add Movie
                    </button>
                </div>

            </Form>
        </>
    );
};

export default MovieForm;