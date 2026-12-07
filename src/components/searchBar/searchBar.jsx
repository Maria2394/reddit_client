import React, { useState } from 'react'
import { FaSearch } from "react-icons/fa"
import "./searchBar.css"

export const SearchBar = ({ setResults }) => {
    const [input, setInput] = useState("")

     
    const fetchData = async (value) => {
        try {
            const response = await fetch(
                "https://jsonplaceholder.typicode.com/users"
            );

            console.log("Response status:", response.status);

            const json = await response.json();

            console.log("Users received:", json);

            const results = json.filter((user) =>
                user.name.toLowerCase().includes(value.toLowerCase())
            );

            console.log("Matching users:", results);

            setResults(results);

        } catch (error) {
            console.error("Error:", error);
        }
    };
   

    // Function that calls the API
    const handleChange = (value) => {
        setInput(value);
        fetchData(value);
    };

    return (
        <div className="input-wrapper">
            <FaSearch id="search-icon" />
            <input
                placeholder="Type to search..."
                value={input}
                onChange={(e) => handleChange(e.target.value)}
            />
        </div>
    )
}