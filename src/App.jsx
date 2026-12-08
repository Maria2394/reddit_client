import { useState } from 'react'
import './App.css'
import { SearchBar } from "./components/searchBar/searchBar";
import { SearchResultList } from "./components/searchResultList/searchResultList"
import { SearchResult} from "./components/searchResult/searchResult"

function App() {

  const [results, setResults] = useState([]);
  const [selectedResult, setSelectedResult] = useState(null);

  return (
  <div className="App">
    <div className="searchBarContainer">
      <SearchBar 
        setResults={setResults}
        setSelectedResult={setSelectedResult}
         />
       
      {selectedResult ? (
        <SearchResult result={selectedResult} />
      ) : (
        <SearchResultList
          results={results}
          setSelectedResult={setSelectedResult}
        />        
      )}
       <div className="attribution">
          Data from <a href="https://dishdirectory.com" target="_blank" rel="noreferrer">
            Dish Directory
          </a>. Each record keeps the license of its source,
          listed in meta.sources. A listing is a record, not an endorsement.
        </div>
    </div>
  </div>
);

}

export default App
