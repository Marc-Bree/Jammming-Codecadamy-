import { useEffect, useState } from 'react';
import { getToken, searchTracks } from '../services/api';

export default function useSongs(searchTerm) {
  const [songs, setSongs] = useState([]);

  useEffect(() => {
    if (!searchTerm || !searchTerm.trim()) {
      setSongs([]);
      return;
    }

    const loadSongs = async () => {
      try {
        const token = await getToken();
        const tracks = await searchTracks(token, searchTerm);
        setSongs(tracks);
      } catch (error) {
        console.error('Error fetching songs:', error);
        setSongs([]);
      } 
    };
    loadSongs();
  }, [searchTerm]);

  return { songs };
}