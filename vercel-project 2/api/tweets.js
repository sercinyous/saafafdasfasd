const fetch = require('node-fetch');

module.exports = async (req, res) => {
    // CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    const BEARER_TOKEN = process.env.X_BEARER_TOKEN;
    const USERNAME = process.env.X_USERNAME || 'sondakika';
    const TWEET_COUNT = process.env.X_TWEET_COUNT || '25';

    if (!BEARER_TOKEN) {
        return res.status(500).json({ error: 'Bearer token not configured' });
    }

    try {
        // Get user ID
        const userRes = await fetch(
            `https://api.twitter.com/2/users/by/username/${USERNAME}`,
            {
                headers: { 'Authorization': `Bearer ${BEARER_TOKEN}` }
            }
        );

        if (!userRes.ok) {
            const err = await userRes.json();
            return res.status(userRes.status).json(err);
        }

        const userData = await userRes.json();
        const userId = userData.data.id;

        // Get tweets
        const params = new URLSearchParams({
            'max_results': TWEET_COUNT,
            'tweet.fields': 'created_at,public_metrics,entities',
            'user.fields': 'name,username,profile_image_url,verified',
            'expansions': 'author_id,attachments.media_keys',
            'media.fields': 'url,preview_image_url'
        });

        const tweetsRes = await fetch(
            `https://api.twitter.com/2/users/${userId}/tweets?${params}`,
            {
                headers: { 'Authorization': `Bearer ${BEARER_TOKEN}` }
            }
        );

        if (!tweetsRes.ok) {
            const err = await tweetsRes.json();
            return res.status(tweetsRes.status).json(err);
        }

        const tweetsData = await tweetsRes.json();
        
        return res.status(200).json(tweetsData);

    } catch (error) {
        console.error('API Error:', error);
        return res.status(500).json({ error: error.message });
    }
};
