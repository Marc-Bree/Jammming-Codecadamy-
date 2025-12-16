import '../styles/SearchResult.css';
import TrackList from './TrackList';

export default function SearchResult({ tracks, onAdd }) {
  return (
    <div className="SearchResults">
      <h2>Results</h2>
      <TrackList
        tracks={tracks}
        onAdd={onAdd}
        isInPlaylist={false}
      />
    </div>
  );
}