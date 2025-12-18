import '../styles/Home.css';

import Header from '../components/Header.js';
import SearchBar from '../components/SearchBar';
import SearchResult from '../components/SearchResult';
import Playlist from '../components/Playlist';
import { useState } from 'react';
import useSongs from '../hooks/useSongs';
import { getToken, savePlaylist as savePlaylistApi } from '../services/api';

function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [playlistTracks, setPlaylistTracks] = useState([]);
  const [playlistName, setPlaylistName] = useState('New Playlist');

  // Stores the output songs into a varieble called searchResults
  const { songs: searchResults } = useSongs(searchTerm);

  const handleSearch = (term) => {
    setSearchTerm(term); 
  };

  const addTrack = (track) => {
    setPlaylistTracks(prev =>
      prev.some(t => t.id === track.id) ? prev : [...prev, track]
    );
  };

  const removeTrack = (track) => {
    setPlaylistTracks(prev =>
      prev.filter(t => t.id !== track.id)
    );
  };

  // Name playlist = playListName , song uris = trackUris
  const savePlaylist = async () => {
    try {
        const trackUris = playlistTracks.map(t => t.uri);    
         if (!trackUris.length) return;

         const token = await getToken();
         console.log('token:', token);

         const playlist = await savePlaylistApi(token, playlistName, trackUris);
         console.log('Saved playlist on Spotify', playlist);

         setPlaylistTracks([]);
         setPlaylistName('New Playlist');
    } catch(error) {
        console.log('Failed to save Playlist', error);
    }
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
            onSave={savePlaylist}
          />
        </div>
      </div>
    </div>
  );
}

export default Home;