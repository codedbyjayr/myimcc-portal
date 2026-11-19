-- Applied to production on 2026-11-19. Quick Links are database configuration;
-- GitHub/Vercel deployment does not execute this file.
UPDATE public.sso_links
SET url = 'https://imcc-careerhub.vercel.app/',
    roles = 'student,faculty,teacher,dean', is_active = true
WHERE label = 'Career Hub';

UPDATE public.sso_links
SET url = 'https://lms-ai-backend-git-main-francis-co.vercel.app/',
    roles = 'dean,teacher', is_active = true
WHERE label = 'LMS';
