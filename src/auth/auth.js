import { AccessToken } from 'livekit-server-sdk';
import * as dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const createToken = async () => {
    const participantName = 'quickstart-username';
    const roomName = 'quickstart-room';
    const at = new AccessToken(process.env.LIVEKIT_API_KEY, process.env.LIVEKIT_API_SECRET, {
        identity: participantName,
        ttl: '24h',
    });
    at.addGrant({ roomJoin: true, room: roomName });

    return await at.toJwt();
};

const token = await createToken();
console.log('Token:', token);
