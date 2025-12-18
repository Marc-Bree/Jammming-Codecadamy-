const clientId = 'CLIENTID';
const clientSecret = 'CLIENTSECRET';

export const getToken = async () => {
    try {
        const response = await fetch(`https://accounts.spotify.com/api/token`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: new URLSearchParams({
                grant_type: 'client_credentials',
                client_id: clientId,
                client_secret: clientSecret
            }),
        });

        if (response.ok) {
            const jsonResponse = await response.json();
            console.log('Token:', jsonResponse);
            return jsonResponse.access_token;
        } else {
            throw new Error(`Token request failed: ${response.status} ${response.statusText}`);
        }   
    } catch(error) {
        console.log('Error getting token:', error);
    }
};

export const searchTracks = async (token, term) => {
    if (!term || !term.trim()) return [];

    // Converts the string into a URL-safe form
    const query = encodeURIComponent(term.trim());

    try {
        const response = await fetch(`https://api.spotify.com/v1/search?type=track&q=${query}`, {
            method: 'GET',
            headers: {
            Authorization: `Bearer ${token}`
            },
        });

        if (response.ok) {
            const jsonResponse = await response.json();
                const tracks = (jsonResponse.tracks?.items || []).map(track => ({
                    id: track.id,
                    name: track.name,
                    artist: track.artists[0]?.name ?? 'Unknown artist',
                    album: track.album?.name ?? 'Unknown album',
                    uri: track.uri,
                }));
                return tracks;
        } else {
            throw new Error(`Search request failed: ${response.status} ${response.statusText}`);
        }
    } catch (error) {
        console.error('Error searching tracks:', error);
        return []; 
    }
};

export const savePlaylist = async (token, playlistName, uris) => {
    if (!playlistName || !uris || uris.length === 0) {
        throw new Error('Playlist name and at least one track URI are required');
    }

    // Get userID
    try {
        const idResponse = await fetch('https://api.spotify.com/v1/me', {
            method: 'GET',
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        if (!idResponse.ok) {
            throw new Error(`Search request failed: ${idResponse.status} ${idResponse.statusText}`);
        } 
        const jsonIdResponse = await idResponse.json();
        const userId = jsonIdResponse.id;
            
        
    // Create Playlist
        const createResponse = await fetch(`https://api.spotify.com/v1/users/${userId}/playlists`, {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                'name': playlistName,
                'public': false,
            }),
        });
        if (!createResponse.ok) {
            throw new Error(`Search request failed: ${createResponse.status} ${createResponse.statusText}`);
        } 
        const playlist = await createResponse.json();


    // Add tracks to playlist
        const addResponse = await fetch(`https://api.spotify.com/v1/playlists/${playlist.id}/tracks`, {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ uris }),
        });
        if (!addResponse.ok) {
            throw new Error(`Search request failed: ${createResponse.status} ${createResponse.statusText}`);
        }
        return playlist;

    } catch (error) {
        console.error('Error saving playlist:', error);
        return []; 
    };  
}