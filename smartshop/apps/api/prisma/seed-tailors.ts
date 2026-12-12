import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('1. Creating standard coordinates table for tailors...');

  await prisma.$executeRawUnsafe(`
    DO $$ BEGIN
      CREATE TYPE kyc_status AS ENUM ('PENDING','SUBMITTED','VERIFIED','REJECTED');
    EXCEPTION
      WHEN duplicate_object THEN null;
    END $$;
  `);

  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS tailors (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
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
      lat DOUBLE PRECISION NOT NULL,
      lng DOUBLE PRECISION NOT NULL,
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

  console.log('2. Upserting tailors in Kolkata...');

  const u1 = await prisma.users.upsert({
    where: { email: 'rafiq.tailors@smartshop.in' },
    update: {},
    create: {
      full_name: 'Master Md. Rafiq',
      email: 'rafiq.tailors@smartshop.in',
      phone_e164: '+919830111222',
    },
  });

  const u2 = await prisma.users.upsert({
    where: { email: 'das.boutique@smartshop.in' },
    update: {},
    create: {
      full_name: 'Subhashish Das',
      email: 'das.boutique@smartshop.in',
      phone_e164: '+919830333444',
    },
  });

  await prisma.$executeRawUnsafe(`
    INSERT INTO tailors (
      id, user_id, shop_name, slug, phone_e164, address_line, city, state, postal_code,
      lat, lng, service_radius_km, specialties, verification_status, rating_avg, rating_count,
      jobs_completed, price_from_minor, avg_turnaround_days, is_active
    ) VALUES (
      gen_random_uuid(), '${u1.id}', 'Rafiq Master & Sons Tailors', 'rafiq-master-tailors',
      '+919830111222', '45 Park Circus Avenue', 'Kolkata', 'West Bengal', '700017',
      22.5411, 88.3612, 8.0, ARRAY['blouse-stitching','kurta-alteration','resizing'],
      'VERIFIED', 4.9, 128, 412, 14900, 2, true
    )
    ON CONFLICT (slug) DO NOTHING;
  `);

  await prisma.$executeRawUnsafe(`
    INSERT INTO tailors (
      id, user_id, shop_name, slug, phone_e164, address_line, city, state, postal_code,
      lat, lng, service_radius_km, specialties, verification_status, rating_avg, rating_count,
      jobs_completed, price_from_minor, avg_turnaround_days, is_active
    ) VALUES (
      gen_random_uuid(), '${u2.id}', 'Das Designer Studio & Drapers', 'das-designer-studio',
      '+919830333444', 'Sector 1, Salt Lake City', 'Kolkata', 'West Bengal', '700064',
      22.5867, 88.4178, 10.0, ARRAY['bridal','lehenga-fitting','hemming','suit-alteration'],
      'VERIFIED', 4.8, 94, 280, 29900, 3, true
    )
    ON CONFLICT (slug) DO NOTHING;
  `);

  console.log('Tailors created and seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
