import '../styles/Home.css';
import Header from '../components/Header.js';
import SearchBar from '../components/SearchBar';
import SearchResult from '../components/SearchResult';
import Playlist from '../components/Playlist';
import { useState } from 'react';

function Home() {
  // Full list of all available tracks
  const allTracks = ([
    { id: 1, name: 'Song One', artist: 'Artist A', album: 'Album X', uri: 'spotify:track:1' },
    { id: 2, name: 'Song Two', artist: 'Artist B', album: 'Album Y', uri: 'spotify:track:2' },
    { id: 3, name: 'Song Three', artist: 'Artist C', album: 'Album Z', uri: 'spotify:track:3' },
    { id: 4, name: 'Song Four', artist: 'Artist D', album: 'Album A', uri: 'spotify:track:4' },
  ]);

  // Filtered search results based on search term
  const [searchResults, setSearchResults] = useState(allTracks);
  
  // State for tracks added to the user's playlist
  const [playlistTracks, setPlaylistTracks] = useState([]);
  const [playlistName, setPlaylistName] = useState('New Playlist');

  // Method to handle search 
  const handleSearch = (searchTerm) => {
    if (!searchTerm.trim()) {
      // If search is empty, show all tracks
      setSearchResults(allTracks);
      return;
    }

    const filtered = allTracks.filter(track => {
      const searchLower = searchTerm.toLowerCase();
      return (
        track.name.toLowerCase().includes(searchLower) ||
        track.artist.toLowerCase().includes(searchLower) ||
        track.album.toLowerCase().includes(searchLower)
      );
    });
    setSearchResults(filtered);
  };

  // Method to add a track to the playlist
  const addTrack = (track) => {
    setPlaylistTracks(prev =>
      prev.some(t => t.id === track.id) ? prev : [...prev, track]
    );
  };

  // Function to remove a track from the playlist
  const removeTrack = (track) => {
    setPlaylistTracks(prev => 
      prev.filter(t => t.id !== track.id)
    );
  };

  const savePlayList = () => {
    const trackUris = playlistTracks.map(track => track.uri);
    console.log('Playlist Name:', playlistName);
    console.log('Track URIs', trackUris);
    // Add API

    // Reset playlist after saving
    setPlaylistTracks([]);
    setPlaylistName('New Playlist')
  };

  return (
    <div className="pageWrapper">
      <Header />
      <div className="content">
        <SearchBar onSearch={handleSearch} />
        <div className="columns">
          <SearchResult
            tracks={searchResults}
            onAdd={addTrack}
          />
          <Playlist
            name="New Playlist"
            tracks={playlistTracks}
            onRemove={removeTrack}
            playlistName={playlistName}
            onNameChange={setPlaylistName}
            onSave={savePlayList}
          />
        </div>
      </div>
    </div>
  );
}

export default Home;