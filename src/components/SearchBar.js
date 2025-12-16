import '../styles/SearchBar.css';
import Search from '../static/images/Search.svg';
import greenArrow from '../static/images/greenArrow.svg';

export default function SearchBar() {
    return (
        <div className="SearchBar">
            <div className="SearchBarInputWrapper">
                <img 
                    src={Search} 
                    alt="Search" 
                    className="SearchIcon" />
                <input
                    className="SearchBarInput"
                    placeholder="What do you want to play?" />
            </div>
            <button className="SearchBarBtn" aria-label="Search">
                <img src={greenArrow} alt="Send" className="SendIcon" />
            </button>
        </div>
    );
}