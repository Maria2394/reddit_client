import React from 'react'
import "./searchResultList.css"
import {SearchResult} from "../searchResult/searchResult"


export const SearchResultList = ({ results, setSelectedResult }) => {
    //So it doesn'r render an empty box if we have not typed anything yet
    if (!results || results.length === 0) {
        return null;
    };
    return (
        <div className="resultsList">
            {results.slice(0, 10).map((result) => (
                <div className="resultItem"
                    key={result.slug} 
                    onClick={()=> setSelectedResult(result)}>
                {result.name}
                </div>               
            ))}
        </div>
    );
};