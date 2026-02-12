-- 1. Create the HERO table
CREATE TABLE IF NOT EXISTS hero (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL DEFAULT 'Mohamed Hanafy',
    role TEXT NOT NULL DEFAULT 'Full Stack Engineer',
    bio TEXT NOT NULL DEFAULT 'Professional developer specializing in modern web technologies.',
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Create the PROJECTS table
CREATE TABLE IF NOT EXISTS projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    description TEXT,
    image TEXT,
    category TEXT,
    icon TEXT DEFAULT 'Layers',
    tags TEXT[] DEFAULT '{}',
    link TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Create the ABOUT table
CREATE TABLE IF NOT EXISTS about (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL DEFAULT 'Building Digital Excellence',
    description TEXT NOT NULL DEFAULT 'Focused on creating high-performance, scalable web applications with premium user experiences.',
    features JSONB DEFAULT '[
        {"title": "Fast Performance", "desc": "Optimized for speed and SEO.", "icon": "Zap"},
        {"title": "Responsive Design", "desc": "Perfect look on any device screen.", "icon": "Layout"},
        {"title": "Clean Code", "desc": "Maintainable and modern architecture.", "icon": "Cpu"}
    ]'::jsonb,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Insert initial data (only if tables are empty)
INSERT INTO hero (id, name, role, bio) 
SELECT 1, 'Mohamed Hanafy', 'Full Stack Engineer', 'I build robust and scalable web applications with a focus on modern user experiences.'
WHERE NOT EXISTS (SELECT 1 FROM hero WHERE id = 1);

INSERT INTO about (id, title, description) 
SELECT 1, 'Building Digital Excellence', 'Focused on creating high-performance, scalable web applications with premium user experiences.'
WHERE NOT EXISTS (SELECT 1 FROM about WHERE id = 1);

-- Note: Set up RLS (Row Level Security) if needed in Supabase dashboard.
-- For now, we assume public access or admin key usage for simplicity.
