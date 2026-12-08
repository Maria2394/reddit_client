import React, { useState } from 'react'
import "./searchBar.css"
import SearchIcon from '@mui/icons-material/Search';

export const SearchBar = ({ setResults }) => {
    const [input, setInput] = useState("")

     
    const fetchData = async (value) => {
        try {
            const response = await fetch(
                "https://dishdirectory.com/api/v1/listings"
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
        <div className="inputWrapper">
            <input
                placeholder="Type to search..."
                value={input}
                onChange={(e) => handleChange(e.target.value)}
            />
            <div className="searchIcon">
                <SearchIcon />
            </div>
            
        </div>
    )
}