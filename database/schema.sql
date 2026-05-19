-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "postgis";

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  avatar VARCHAR(500),
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'user' CHECK (role IN ('user', 'admin', 'enterprise')),
  subscription VARCHAR(50) DEFAULT 'free' CHECK (subscription IN ('free', 'starter', 'pro', 'enterprise')),
  health_profile JSONB DEFAULT '{}',
  preferences JSONB DEFAULT '{}',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP
);

-- Routes table
CREATE TABLE IF NOT EXISTS routes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  origin_point GEOGRAPHY(POINT, 4326) NOT NULL,
  destination_point GEOGRAPHY(POINT, 4326) NOT NULL,
  origin_address VARCHAR(500),
  destination_address VARCHAR(500),
  distance NUMERIC DEFAULT 0,
  duration INTEGER DEFAULT 0,
  polyline TEXT,
  health_score NUMERIC DEFAULT 0,
  aqi NUMERIC DEFAULT 0,
  traffic_level VARCHAR(50) DEFAULT 'low',
  construction_zones JSONB DEFAULT '[]',
  industrial_zones JSONB DEFAULT '[]',
  is_saved BOOLEAN DEFAULT false,
  is_favorite BOOLEAN DEFAULT false,
  shared BOOLEAN DEFAULT false,
  share_token VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP
);

-- AQI Data table
CREATE TABLE IF NOT EXISTS aqi_data (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  location_point GEOGRAPHY(POINT, 4326) NOT NULL,
  aqi NUMERIC NOT NULL,
  pm25 NUMERIC,
  pm10 NUMERIC,
  o3 NUMERIC,
  no2 NUMERIC,
  so2 NUMERIC,
  co NUMERIC,
  source VARCHAR(255),
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  expires_at TIMESTAMP
);

-- Health Metrics table
CREATE TABLE IF NOT EXISTS health_metrics (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  date DATE DEFAULT CURRENT_DATE,
  exposure_level NUMERIC DEFAULT 0,
  pollutant_exposure JSONB DEFAULT '{}',
  journey_count INTEGER DEFAULT 0,
  total_distance NUMERIC DEFAULT 0,
  total_duration INTEGER DEFAULT 0,
  health_score NUMERIC DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Alerts table
CREATE TABLE IF NOT EXISTS alerts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type VARCHAR(50) NOT NULL CHECK (type IN ('health', 'traffic', 'construction', 'pollution')),
  title VARCHAR(255) NOT NULL,
  message TEXT,
  location_point GEOGRAPHY(POINT, 4326),
  severity VARCHAR(50) DEFAULT 'medium' CHECK (severity IN ('low', 'medium', 'high', 'critical')),
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  expires_at TIMESTAMP
);

-- Chat Messages table
CREATE TABLE IF NOT EXISTS chat_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  role VARCHAR(50) NOT NULL CHECK (role IN ('user', 'assistant')),
  citations JSONB DEFAULT '[]',
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Saved Preferences table
CREATE TABLE IF NOT EXISTS saved_preferences (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  preference_name VARCHAR(255) NOT NULL,
  preference_type VARCHAR(50),
  preference_data JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Route Shares table
CREATE TABLE IF NOT EXISTS route_shares (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  route_id UUID NOT NULL REFERENCES routes(id) ON DELETE CASCADE,
  shared_by_user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  shared_with_email VARCHAR(255),
  share_token VARCHAR(255) UNIQUE,
  access_count INTEGER DEFAULT 0,
  expires_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Analytics Events table
CREATE TABLE IF NOT EXISTS analytics_events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  event_type VARCHAR(255) NOT NULL,
  event_data JSONB DEFAULT '{}',
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_routes_user_id ON routes(user_id);
CREATE INDEX idx_routes_created_at ON routes(created_at DESC);
CREATE INDEX idx_aqi_data_location ON aqi_data USING GIST(location_point);
CREATE INDEX idx_aqi_data_timestamp ON aqi_data(timestamp DESC);
CREATE INDEX idx_health_metrics_user_date ON health_metrics(user_id, date);
CREATE INDEX idx_alerts_user_id ON alerts(user_id);
CREATE INDEX idx_chat_messages_user_id ON chat_messages(user_id, created_at DESC);
CREATE INDEX idx_analytics_events_user ON analytics_events(user_id);

-- Authorization is enforced by the application JWT layer.
-- Do not use Supabase-only helpers such as auth.uid() in this PostgreSQL schema.
