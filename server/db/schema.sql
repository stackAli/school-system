-- Development reset: deletes all tables and data, then rebuilds them.
-- Remove these DROP lines once you have real data you want to keep.
DROP TABLE IF EXISTS registrations;
DROP TABLE IF EXISTS courses;
DROP TABLE IF EXISTS users;

-- ===================== USERS =====================
CREATE TABLE users (
  id            SERIAL PRIMARY KEY,
  name          VARCHAR(100) NOT NULL,
  email         VARCHAR(255) NOT NULL UNIQUE CHECK (email = LOWER(email)),
  password_hash TEXT NOT NULL,
  role          VARCHAR(20) NOT NULL DEFAULT 'student'
                CHECK (role IN ('admin', 'student')),
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ===================== COURSES =====================
CREATE TABLE courses (
  id          SERIAL PRIMARY KEY,
  code        VARCHAR(20) NOT NULL UNIQUE,
  title       VARCHAR(150) NOT NULL,
  description TEXT,
  capacity    INTEGER NOT NULL DEFAULT 30 CHECK (capacity > 0),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ===================== REGISTRATIONS =====================
CREATE TABLE registrations (
  id         SERIAL PRIMARY KEY,
  student_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  course_id  INTEGER NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (student_id, course_id)
);

-- Speeds up "how many students are in this course?"
CREATE INDEX idx_registrations_course_id ON registrations (course_id);