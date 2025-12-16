import '../styles/PlayList.css';
import TrackList from './TrackList';

export default function Playlist({ name, tracks, onRemove, playlistName, onNameChange, onSave }) {
  const hasTracks = tracks && tracks.length > 0;

  const handleSave = () => {
    if (hasTracks && onSave) {
      onSave();
    }
  };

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
          <button className="PlayListSave" onClick={handleSave}>
              Save to Spotify
            </button>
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