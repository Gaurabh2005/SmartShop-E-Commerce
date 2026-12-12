import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function migrate() {
  console.log('Enabling PostGIS extension and creating tailors schema...');

  // 1. Extensions
  await prisma.$executeRawUnsafe(`CREATE EXTENSION IF NOT EXISTS postgis;`);
  await prisma.$executeRawUnsafe(`CREATE EXTENSION IF NOT EXISTS "uuid-ossp";`);

  // 2. Types
  await prisma.$executeRawUnsafe(`
    DO $$ BEGIN
      CREATE TYPE kyc_status AS ENUM ('PENDING','SUBMITTED','VERIFIED','REJECTED');
    EXCEPTION
      WHEN duplicate_object THEN null;
    END $$;
  `);

  // 3. Tailors Table
  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS tailors (
      id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
      user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
      shop_name TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      bio TEXT,
      phone_e164 TEXT NOT NULL,
      whatsapp_e164 TEXT,
      address_line TEXT NOT NULL,
      city TEXT NOT NULL,
      state TEXT NOT NULL,
      postal_code TEXT NOT NULL,
      geo GEOGRAPHY(POINT, 4326) NOT NULL,
      service_radius_km NUMERIC(5,2) NOT NULL DEFAULT 5,
      specialties TEXT[] NOT NULL DEFAULT '{}',
      languages TEXT[] NOT NULL DEFAULT '{}',
      does_home_visit BOOLEAN NOT NULL DEFAULT FALSE,
      does_pickup BOOLEAN NOT NULL DEFAULT FALSE,
      verification_status kyc_status NOT NULL DEFAULT 'PENDING',
      verified_at TIMESTAMPTZ,
      rating_avg NUMERIC(3,2) NOT NULL DEFAULT 0,
      rating_count INT NOT NULL DEFAULT 0,
      jobs_completed INT NOT NULL DEFAULT 0,
      price_from_minor BIGINT,
      avg_turnaround_days INT,
      opening_hours JSONB NOT NULL DEFAULT '{}',
      is_active BOOLEAN NOT NULL DEFAULT TRUE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );
  `);

  // 4. Spatial GIST Index
  await prisma.$executeRawUnsafe(`
    CREATE INDEX IF NOT EXISTS idx_tailors_geo ON tailors USING GIST (geo);
  `);

  console.log('PostGIS Tailor schema successfully created!');
}

migrate()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
