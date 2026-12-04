import React from 'react'
import "./searchResultList.css"


export const SearchResultList = ({ results }) => {
    return (
        <div className="results-list">
            {results.map((result) => {
                return (
                    <div className="result-item" key={result.data.id}>
                        <h3>{result.data.title}</h3>

                        <p>{result.data.subreddit_name_prefixed}</p>

                        <p>Posted by: {result.data.author}</p>

                        <a href={result.data.url} target="_blank" rel="noreferrer">
                            View post
                        </a>
                    </div>
                );
            })}
        </div>
    );
};