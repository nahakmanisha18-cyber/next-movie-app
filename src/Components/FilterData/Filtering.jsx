"use client"

import Button from "../Common/Button"
import "./Filtering.css" 


const Filtering = ({ handleFilter, handleSort }) => {
    return (
        <>
            <div className="filltering d-flex  justify-content-spacearound align-items-center">
                <div className="left">
                    <Button name="All" className="" onClick={() => handleFilter("All")} />
                    <Button name="Action" className="" onClick={() => handleFilter("Action")} />
                    <Button name="Comedy" className="" onClick={() => handleFilter("Comedy")}v />
                    <Button name="Drama" className="" onClick={() => handleFilter("Drama")} />
                    <Button name="Horror" className="" onClick={() => handleFilter("Horror")} />
                    <Button name="Thriller" className="" onClick={() => handleFilter("Thrill")} />
                    <Button name="Crime" className="" onClick={() => handleFilter("Crime")} />
                    
                </div>

                <div className="right">
                    <select onChange={(e) => handleSort(e.target.value)}>
                        <option value="">Sort By</option>
                        <option value="ratingHigh">High Rating</option>
                        <option value="ratingLow">Low Rating</option>
                        <option value="yearHigh">New</option>
                        <option value="yearLow">Old</option>
                    </select>
                </div>
            </div>
        </>
    )
}

export default Filtering