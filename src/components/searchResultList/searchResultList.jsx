import React from 'react'
import "./searchResultList.css"
import {SearchResult} from "../searchResult/searchResult"


export const SearchResultList = ({ results, setSelectedResult }) => {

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