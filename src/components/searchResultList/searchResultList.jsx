import React from 'react'
import "./searchResultList.css"
import {SearchResult} from "../searchResult/searchResult"


export const SearchResultList = ({ results }) => {

    return (
        <div className="results-list">
            {results.map((result) => (
                <div key={result.id}>
                    {result.name}
                </div>
            ))}
        </div>
    );
};