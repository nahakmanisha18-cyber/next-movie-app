"use client";
import { Navbar, Form, Button, Row, Col, Container } from "react-bootstrap";
import Link from "next/link";
import "./Header.css";
import { FaSearch } from "react-icons/fa";
const Header = ({ search, setSearch, handleSearch, allMovies, setMovies }) => {

    const handleInputSearch = (e) => {
        const value = e.target.value;
        setSearch(value);

        if (value === "") {
            setMovies(allMovies);
        }
    } 

    return (
        <Navbar expand="lg" className="header-navbar">
            <Container fluid>
                <Link href="/" className="logo">
                    Stream<span>X</span>
                </Link>
                <div>
                    <Row className="g-2 align-items-center">
                        <Col>
                            <Form.Control type="search" placeholder="Search Movies..." className="search-box" value={search} onChange={handleInputSearch} />
                        </Col>

                        <Col xs="auto">
                            <Button className="search-btn" type="button" onClick={handleSearch} >
                                <FaSearch />
                            </Button>
                        </Col>

                        <Col xs="auto">
                            <Link href="/add-movie">
                                <Button className="add-btn" type="button">
                                    + Add Movie
                                </Button>
                            </Link>
                           
                        </Col>
                    </Row>
                
                </div>

            </Container>
        </Navbar>
    );
};

export default Header;