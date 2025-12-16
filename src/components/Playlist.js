import '../styles/PlayList.css';
import TrackList from './TrackList';

export default function Playlist({ name, tracks, onRemove, playlistName, onNameChange }) {
  const hasTracks = tracks && tracks.length > 0;

  return (
    <div className="Playlist">
      <h2 className="Playlist-header">
        <input 
          className="PlayListName" 
          value={playlistName}
          onChange={(e) => onNameChange(e.target.value)}
          placeholder={name}
        />
        {hasTracks && (
          <button className="PlayListSave">Save to Spotify</button>
        )}
      </h2>
      <TrackList
        tracks={tracks}
        onRemove={onRemove}
        isInPlaylist={true}
      />
    </div>
  );
}