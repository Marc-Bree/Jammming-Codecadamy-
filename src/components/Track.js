import '../styles/Track.css';

export default function Track({ track, onAdd, onRemove, isInPlaylist }) {
  const handleClick = () => {
    if (isInPlaylist && onRemove) {
      onRemove(track);
    } else if (!isInPlaylist && onAdd) {
      onAdd(track);
    }
  };

  const buttonLabel = isInPlaylist ? '-' : '+';

  return (
    <div className="Track">
      <div className="Track-information">
        <h3>{track.name}</h3>
        <p>{track.artist} | {track.album}</p>
      </div>
      <button className="Track-action" onClick={handleClick}>
        {buttonLabel}
      </button>
    </div>
  );
}