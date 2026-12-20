ALTER TABLE public.portfolio_projects
    ADD COLUMN specialization text,
    ADD COLUMN accomplishment text,
    ADD COLUMN engineering_practices text[] NOT NULL DEFAULT '{}';

UPDATE public.portfolio_projects AS project
SET specialization = seed.specialization,
    accomplishment = seed.accomplishment,
    engineering_practices = seed.practices
FROM (VALUES
    ('cielata', 'Cross-platform media playback with Rust, egui and libmpv', 'Built a desktop player that remembers each viewer’s preferred sources, recovers interrupted streams and keeps up to eight people in sync during watch parties.', ARRAY['Kept watchlists, viewing progress and playback preferences separate for each local profile.', 'Used source fingerprints to find the previous stream when a viewer resumes a title.', 'Matched dialogue across subtitle files to correct timing offsets and gradual drift, rejecting corrections when fewer than 75% of matches agree within 350 milliseconds.']::text[]),
    ('fallen-tear', 'Unity and C# gameplay systems', 'Built quest progression logic, scripted gameplay sequences, and development tools using Unity and C#.', ARRAY['Sequenced quest events and tracked objectives to keep progression consistent across interactive sequences.', 'Integrated wind mechanics, sand drill worm spawning, and weather events with existing gameplay systems.', 'Investigated gameplay bugs and refactored existing systems to support new features. Worked with Technical Art on feature integration and technical fixes.']::text[]),
    ('sellers-notebook', 'Full-stack development with Next.js, TypeScript, and Neon Postgres', 'Unified 5 seller workflows: inventory, orders, expenses, supplier purchasing, and pricing.', ARRAY['Used PostgreSQL transactions for related writes and revision checks to detect stale edits.', 'Scoped business records and private attachments to authenticated owners, with live synchronization across signed-in devices.', 'Published a preview with fictional data so visitors can review the workspace before signing in.']::text[]),
    ('surprises', 'Full-stack development with Next.js and Supabase', 'Built 4 message categories and support for up to 50 saved favorites per browser.', ARRAY['Used Supabase and PostgreSQL for category-based message retrieval, with a separate browser-local favorites list capped at 50 unique messages.', 'Rate-limited public submissions with a shared Redis store and held submitted messages for approval before publication.']::text[]),
    ('heartfleet', 'Multiplayer game sessions with Next.js and Supabase', 'Built two-player room and match flows that combine turn-based combat with Heartbeat prompts.', ARRAY['Used authenticated players, managed rooms, and database-backed game sessions to organize multiplayer state.']::text[]),
    ('hosting', 'Containerized game server infrastructure with Docker and Linux', 'Automated 4 server operations: provisioning, monitoring, backups, and resource allocation.', ARRAY['Used Docker to isolate game server instances and Pterodactyl Panel and Wings for centralized management.']::text[]),
    ('ched2', 'Enterprise workflow development with Laravel and MySQL', 'Centralized 3 parts of official travel tracking: voyage requests, schedules, and status updates.', ARRAY['Centralized current and historical travel records so status tracking and administrative reports draw from the same database.']::text[]),
    ('ched', NULL, 'Built a system for CHED IV-A staff to track official documents across departments, check processing status, and review document history in one place.', ARRAY[]::text[]),
    ('health', NULL, 'Built four social features—posts, comments, shares, and reactions—and integrated a marketplace for health and wellness products.', ARRAY[]::text[]),
    ('dot', NULL, 'Centralized visitor registrations and accommodation records for Tanauan establishments, with searchable reports and Excel import and export.', ARRAY[]::text[]),
    ('appcon', NULL, 'Built accident reporting, incident management, and a community forum with user authentication for our AppCon 2023 entry.', ARRAY[]::text[]),
    ('game', NULL, 'Built two gameplay modes for an Android game about Batangas heritage: obstacle-avoidance travel and tourism management.', ARRAY[]::text[]),
    ('sprite', NULL, 'Automated GIF frame extraction and layout, turning animated GIFs into game-ready sprite sheets in a single conversion.', ARRAY[]::text[]),
    ('marvel', NULL, 'Built a Windows app that tracks watch progress and organizes Marvel movies and series in two viewing orders: chronological and release order.', ARRAY[]::text[])
) AS seed(id, specialization, accomplishment, practices)
WHERE project.id = seed.id;
