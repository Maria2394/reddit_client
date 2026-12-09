import React, { useState } from 'react'
import "./searchBar.css"
import SearchIcon from '@mui/icons-material/Search';


export const SearchBar = ({ setResults, setSelectedResult }) => {
    const [input, setInput] = useState("")
   
     const handleChange = (value) => {
        setInput(value);
        setSelectedResult(null);
        
         const trimmedValue = value.trim();

        if (trimmedValue) {
            fetchData(trimmedValue);
        } else {
            setResults([]);
        };
    };
     const fetchData = (value) => {
        fetch(`https://dishdirectory.com/api/v1/listings?q=${encodeURIComponent(value)}`)
        .then(response => response.json())
        .then(data => {
            setResults(data.data);
        })
        .catch(error =>{
            console.log("Error fetching data:", error);
        });
     }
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