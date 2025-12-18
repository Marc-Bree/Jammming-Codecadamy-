import '../styles/SearchBar.css';
import { useState } from 'react';
import Search from '../static/images/Search.svg';
import greenArrow from '../static/images/greenArrow.svg';

export default function SearchBar({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState('');

  const handleInputChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const triggerSearch = () => {
    if (onSearch) onSearch(searchTerm);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      triggerSearch();
    }
  };

  return (
    <div className="SearchBar">
      <div className="SearchBarInputWrapper">
        <img 
          src={Search} 
          alt="Search" 
          className="SearchIcon"
        />
        <input
          className="SearchBarInput"
          placeholder="What do you want to play?"
          value={searchTerm}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
        />
      </div>
      <button
        className="SearchBarBtn"
        aria-label="Search"
        onClick={triggerSearch}
      >
        <img src={greenArrow} alt="Send" className="SendIcon" />
      </button>
    </div>
  );
}