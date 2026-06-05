import Card from "react-bootstrap/Card";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import "./Card.css";
import { FaEdit, FaTrash, FaSearch } from "react-icons/fa";
import Button from "../Common/Button";

const MovieCard = ({ movies, handleDelete, handleEdit, handleMovieDetail }) => {

    if (movies.length === 0) {
        return (
            <div className="not-found">
                <div className="search-icon">
                    <FaSearch />
                </div>
                <h3>Movie Not Found</h3>
                <p>Try searching with a different keyword</p>
            </div>
        );
    }
    return (
        <div className="movie-section">
            <div className="section-header">
                <h2>Trending Movies</h2>
            </div>
            <div className="movie-card-container">
                <Row className="g-4">
                    {movies.map((movie) => (
                        <Col key={movie.id} lg={3} md={4} sm={6} xs={12} >
                            <Card className="movie-card">
                                <div className="movie-image-wrapper" onClick={() => handleMovieDetail(movie.id)} >
                                    <Card.Img variant="top" src={movie.movieImage} className="movie-image"/>
                                    <div className="movie-overlay">
                                        <span> {movie.language}</span>
                                    </div>
                                </div>

                                <Card.Body className="movie-body">
                                    <h4 className="movie-title"> {movie.title} </h4>
                                    <p className="movie-desc"> {movie.description} </p>
                                    <div className="movie-info">
                                        <span className="badge-age"> U/A {movie.rating}+ </span>
                                        <span> {movie.year}</span>
                                        <Button name={<FaTrash />}  className="delete-btn" onClick={() => handleDelete(movie.id) }  />
                                        <Button name={<FaEdit />} className="edit-btn" onClick={() =>  handleEdit(movie.id)} />
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}

                </Row>
            </div>

        </div>
    );
};

export default MovieCard;