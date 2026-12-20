UPDATE public.portfolio_projects
SET short_description = 'A desktop media player for Windows, Linux and macOS with household profiles, Smart Play, offline downloads and synchronized watch parties.',
    description_paragraphs = ARRAY[
        'I built Cielata so people sharing a computer can each pick up where they left off. Each viewer can browse movies and series, save a watchlist and play local files without an account. A floating mini player keeps the video in view while they look for what to watch next.',
        'I wrote the desktop app in Rust with egui and eframe for the interface, libmpv for playback and Tokio for asynchronous work. The app keeps profiles and settings in a local Data folder. An optional backend uses Neon Auth and PostgreSQL for library sync, community features and online watch parties.',
        'I used OpenAI Codex as a coding assistant during development and to help create the promotional video for Cielata.'
    ],
    description_bullets = ARRAY[
        'Set up as many as six household profiles with avatars, optional PINs, separate viewing histories and playback presets. Adults can approve titles for a shared kids’ library.',
        'Arrange Home shelves, browse Cinemeta catalogs and news, preview trailers or search by title and IMDb ID. Narrow results by year, genre or rating and explore related work through cast and crew credits. Recent searches, optional online suggestions and localized titles from Wikidata help viewers find a match.',
        'Follow series, actors and franchises, check the release calendar and turn on alerts. Personalized recommendations, paired picks and Surprise Me help viewers decide what to watch.',
        'Prioritize watchlist items, group saved titles into smart collections, mark episodes watched and jump to the next unwatched episode. Import from Trakt, enable playback reporting or review viewing streaks and completion trends in Insights.',
        'Drag in a video or torrent file, connect compatible add-ons or stream directly. Manage up to three downloads at a time for offline viewing. Compatible web streams can open in an external player or cast to Chromecast.',
        'Smart Play ranks sources by previous use, language, quality and availability. Viewers can choose manually or filter by file size, codec, HDR, Dolby Vision and peer count.',
        'Adaptive buffering, low-data mode and quality suggestions help on slower connections. Outside watch parties, the player can retry an interrupted stream and try up to two alternatives. Source fingerprints help it find the same stream later. Optional diagnostics show buffer levels, network activity and peer transfer speeds.',
        'Scrub through scene previews, save labeled bookmarks, change speed and queue the next episode. A Lua script skips intros, recaps and credits using chapter markers, personal timings or community votes. Playback extras include smart prebuffering, seamless episode transitions, gestures, automatic cropping and a sleep timer.',
        'Choose audio tracks, boost dialogue and adjust a five-band equalizer. Style captions, align individual lines or match dialogue against a reference file to correct timing drift. Optional LibreTranslate integration translates text subtitles. Viewers can normalize volume and save subtitle presets.',
        'Switch to TV mode, use Windows XInput controllers or keyboard shortcuts and search settings as you type. Larger text, high contrast and reduced motion make the interface easier to navigate. Each profile can remember the mini player’s size and position, adjust banner colors and set an artwork cache budget.',
        'Host a local network party or use a configured account service for internet rooms. Up to eight viewers can synchronize playback with the host and chat privately while each plays their own source.',
        'With account services enabled, viewers can back up and sync libraries, follow friends, share recommendations, vote, message mutual followers and join reviews, comments and time-linked discussions. Reactions and reporting are built in.',
        'Viewers opt into activity sharing with friends or Discord when configured. Private mode pauses history, source learning, Trakt reporting and presence. Windows uses DPAPI to protect saved sessions, and Argon2 hashes profile PINs.',
        'The torrent engine uses librqbit to fetch pieces near the playhead and after seeks, with uploads disabled. Quick Resume can retain one unfinished cache of up to 2 GiB for 30 minutes. Low-data previews reuse scenes already played.',
        'The backend accepts timing changes only from the room host and uses write receipts to deduplicate requests. The desktop app keeps local playback independent of the account service.',
        'The MIT-licensed GitHub repository includes Rust tests, backend integration tests and GitHub Actions workflows for pull requests, Windows previews and desktop builds. Release packages target Windows x64, Linux x64 and Apple Silicon Macs. Configured Windows builds verify the release archive against its SHA-256 digest before updating and restarting.'
    ]
WHERE id = 'cielata';
