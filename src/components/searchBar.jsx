import React, { useState } from 'react'
import { FaSearch } from "react-icons/fa"
import "./searchBar.css"

export const SearchBar = ({setResults}) =>{
    const [input, setInput] = useState("")
    //Function to fetch data from the API
    const fetchData = (value) =>{
        fetch(`https://www.reddit.com/search.json?q=${encodeURIComponent(value)}&limit=10`)
        .then((response) => response.json())
        .then(json =>{
            const results = json.data.children;
            setResults(results);
         })
         .catch((error) => console.error(error));

        
    };

    const handleChange = (value) => {
        setInput(value)
        fetchData(value)
    };

    return (
        <div className="input-wrapper">
            <FaSearch id="search-icon" />
            <input 
             placeholder="Type to search..."
             value={input} 
             onChange={(e) => handleChange(e.target.value)} />
        </div>
    )
}