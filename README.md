# Fade
3D Muay Thai, kickboxing and boxing game. `public/` is the finished site; Vercel serves it as is.

- Rebuild after changing `src/`: `npm install && npm run build`
- Human body data: MakeHuman base mesh, CC0
- Crowd (`public/crowd.mp3`): CC0 crowd, applause and clap recordings from OpenGameArt and Freesound, mixed with computer-generated voices (Kokoro-82M, Apache 2.0) and whistles made for the game
- Surface scans (`public/surf*.webp`): Poly Haven and ambientCG, CC0
- Online play is peer to peer, with room codes through the public PeerJS broker
