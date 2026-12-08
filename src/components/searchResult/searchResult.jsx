import React from "react";
import "./searchResult.css"

export const SearchResult = ({ result }) => {
    
    return <div className="searchResult">
                <h2>{result.name}</h2>
                <div>City: {result.city}</div>
                <div>Country: {result.country}</div>
                <div>
                    Category: {result.categories?.map(category => category.name).join(", ") ?? ""}
                </div>             
           </div>
      
};