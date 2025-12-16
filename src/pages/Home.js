import '../styles/Home.css';
import Header from '../components/Header.js';
import SearchBar from '../components/SearchBar';
import SearchResult from '../components/SearchResult';
import Playlist from '../components/Playlist';
import { useState } from 'react';

function Home() {
  
  const [searchResults] = useState([
    { id: 1, name: 'Song One', artist: 'Artist A', album: 'Album X' },
    { id: 2, name: 'Song Two', artist: 'Artist B', album: 'Album Y' },
    { id: 3, name: 'Song Three', artist: 'Artist C', album: 'Album Z' },
    { id: 4, name: 'Song Four', artist: 'Artist D', album: 'Album A' },
  ]);

  // State for tracks added to the user's playlist
  const [playlistTracks, setPlaylistTracks] = useState([]);
  const [playlistName, setPlaylistName] = useState('New Playlist');

  // Function to add a track to the playlist
  const handleAddTrack = (track) => {
    setPlaylistTracks(prev =>
      // Check if the track is already in the playlist
      prev.some(t => t.id === track.id) ? prev : [...prev, track]
    );
  };

  // Function to remove a track from the playlist
  const handleRemoveTrack = (track) => {
    setPlaylistTracks(prev => 
        // Keep only tracks whose id does not match the one to remove
        prev.filter(t => t.id !== track.id));
  };

  return (
    <div className="pageWrapper">
      <Header />
      <div className="content">
        <SearchBar />
        <div className="columns">
          <SearchResult
            tracks={searchResults}  // Pass search results as prop
            onAdd={handleAddTrack}  // Pass function to add a track
          />
          <Playlist
            name="New Playlist"
            tracks={playlistTracks}         // Tracks currently in playlist
            onRemove={handleRemoveTrack}    // Function to remove a track
            playlistName={playlistName}
            onNameChange={setPlaylistName}
          />
        </div>
      </div>
    </div>
  );
}

export default Home;