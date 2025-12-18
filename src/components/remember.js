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