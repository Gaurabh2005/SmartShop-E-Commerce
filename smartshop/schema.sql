-- Types / Enums
CREATE TYPE user_role       AS ENUM ('BUYER','SELLER','TAILOR','ADMIN','SUPPORT');
CREATE TYPE kyc_status      AS ENUM ('PENDING','SUBMITTED','VERIFIED','REJECTED');
CREATE TYPE product_status  AS ENUM ('DRAFT','ACTIVE','PAUSED','ARCHIVED');
CREATE TYPE order_status    AS ENUM ('PENDING_PAYMENT','PAID','PROCESSING','SHIPPED','DELIVERED','CANCELLED','REFUNDED');
CREATE TYPE suborder_status AS ENUM ('PLACED','ACCEPTED','PACKED','SHIPPED','DELIVERED','CANCELLED','RETURNED');
CREATE TYPE payout_status   AS ENUM ('SCHEDULED','PROCESSING','PAID','FAILED','ON_HOLD');
CREATE TYPE undertone       AS ENUM ('COOL','WARM','NEUTRAL','OLIVE');

-- Users & Roles
CREATE TABLE users (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email         TEXT UNIQUE,
  phone_e164    TEXT UNIQUE,
  password_hash TEXT,
  full_name     TEXT NOT NULL,
  avatar_url    TEXT,
  locale        TEXT NOT NULL DEFAULT 'en-IN',
  is_active     BOOLEAN NOT NULL DEFAULT TRUE,
  mfa_secret    TEXT,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK (email IS NOT NULL OR phone_e164 IS NOT NULL)
);

CREATE TABLE user_roles (
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  role    user_role NOT NULL,
  granted_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, role)
);

CREATE TABLE addresses (
  id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id      UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  label        TEXT,
  line1        TEXT NOT NULL,
  line2        TEXT,
  city         TEXT NOT NULL,
  state        TEXT NOT NULL,
  postal_code  TEXT NOT NULL,
  country      CHAR(2) NOT NULL DEFAULT 'IN',
  is_default   BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE buyer_profiles (
  user_id          UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  date_of_birth    DATE,
  gender_presentation TEXT,
  measurements     JSONB NOT NULL DEFAULT '{}',
  size_preferences JSONB NOT NULL DEFAULT '{}',
  budget_min_minor BIGINT,
  budget_max_minor BIGINT
);

-- Commission Plans & Sellers
CREATE TABLE categories (
  id        UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  parent_id UUID REFERENCES categories(id),
  slug      TEXT NOT NULL UNIQUE,
  name      TEXT NOT NULL,
  path      TEXT NOT NULL,
  size_chart_id UUID
);

CREATE TABLE commission_plans (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name            TEXT NOT NULL,
  rate_bps        INT  NOT NULL,
  flat_fee_minor  BIGINT NOT NULL DEFAULT 0,
  min_fee_minor   BIGINT NOT NULL DEFAULT 0,
  max_fee_minor   BIGINT,
  category_id     UUID REFERENCES categories(id),
  is_default      BOOLEAN NOT NULL DEFAULT FALSE,
  effective_from  TIMESTAMPTZ NOT NULL DEFAULT now(),
  effective_to    TIMESTAMPTZ,
  CHECK (rate_bps BETWEEN 0 AND 10000)
);

CREATE TABLE sellers (
  id                 UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id            UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE RESTRICT,
  display_name       TEXT NOT NULL,
  slug               TEXT NOT NULL UNIQUE,
  legal_name         TEXT NOT NULL,
  gstin              TEXT,
  pan                TEXT,
  kyc                kyc_status NOT NULL DEFAULT 'PENDING',
  commission_plan_id UUID NOT NULL REFERENCES commission_plans(id),
  payout_account_ref TEXT,
  payout_cycle_days  INT NOT NULL DEFAULT 7,
  rating_avg         NUMERIC(3,2) NOT NULL DEFAULT 0,
  rating_count       INT NOT NULL DEFAULT 0,
  return_rate_30d    NUMERIC(5,4) NOT NULL DEFAULT 0,
  is_active          BOOLEAN NOT NULL DEFAULT FALSE,
  onboarded_at       TIMESTAMPTZ
);

-- Products & Variants
CREATE TABLE products (
  id             UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  seller_id      UUID NOT NULL REFERENCES sellers(id) ON DELETE CASCADE,
  category_id    UUID NOT NULL REFERENCES categories(id),
  title          TEXT NOT NULL,
  slug           TEXT NOT NULL UNIQUE,
  description    TEXT,
  brand          TEXT,
  status         product_status NOT NULL DEFAULT 'DRAFT',
  style_tags     TEXT[] NOT NULL DEFAULT '{}',
  occasion_tags  TEXT[] NOT NULL DEFAULT '{}',
  pattern        TEXT,
  fabric         TEXT,
  dominant_lab   REAL[3],
  palette        JSONB NOT NULL DEFAULT '[]',
  color_season   TEXT[] NOT NULL DEFAULT '{}',
  image_embedding VECTOR(512),
  text_embedding  VECTOR(512),
  attributes     JSONB NOT NULL DEFAULT '{}',
  published_at   TIMESTAMPTZ,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE product_variants (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id    UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  sku           TEXT NOT NULL UNIQUE,
  option_values JSONB NOT NULL,
  price_minor   BIGINT NOT NULL,
  compare_at_minor BIGINT,
  currency      CHAR(3) NOT NULL DEFAULT 'INR',
  stock_qty     INT NOT NULL DEFAULT 0,
  reserved_qty  INT NOT NULL DEFAULT 0,
  measurements  JSONB NOT NULL DEFAULT '{}',
  weight_g      INT,
  is_active     BOOLEAN NOT NULL DEFAULT TRUE,
  CHECK (price_minor >= 0 AND stock_qty >= 0)
);

CREATE TABLE product_images (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  storage_key TEXT NOT NULL,
  position INT NOT NULL DEFAULT 0,
  is_primary BOOLEAN NOT NULL DEFAULT FALSE,
  alt_text TEXT
);

-- Orders & Ledger
CREATE TABLE orders (
  id             UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_number   TEXT NOT NULL UNIQUE,
  buyer_id       UUID NOT NULL REFERENCES users(id),
  status         order_status NOT NULL DEFAULT 'PENDING_PAYMENT',
  currency       CHAR(3) NOT NULL DEFAULT 'INR',
  items_total_minor    BIGINT NOT NULL,
  shipping_total_minor BIGINT NOT NULL DEFAULT 0,
  tax_total_minor      BIGINT NOT NULL DEFAULT 0,
  discount_total_minor BIGINT NOT NULL DEFAULT 0,
  grand_total_minor    BIGINT NOT NULL,
  shipping_address JSONB NOT NULL,
  placed_at      TIMESTAMPTZ,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE seller_suborders (
  id               UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id         UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  seller_id        UUID NOT NULL REFERENCES sellers(id),
  status           suborder_status NOT NULL DEFAULT 'PLACED',
  subtotal_minor   BIGINT NOT NULL,
  shipping_minor   BIGINT NOT NULL DEFAULT 0,
  commission_rate_bps INT NOT NULL,
  commission_flat_minor BIGINT NOT NULL DEFAULT 0,
  commission_minor    BIGINT NOT NULL,
  gateway_fee_minor   BIGINT NOT NULL DEFAULT 0,
  payout_minor        BIGINT NOT NULL,
  payout_id           UUID,
  tracking_number     TEXT,
  carrier             TEXT,
  UNIQUE (order_id, seller_id)
);

CREATE TABLE order_items (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  suborder_id   UUID NOT NULL REFERENCES seller_suborders(id) ON DELETE CASCADE,
  variant_id    UUID NOT NULL REFERENCES product_variants(id),
  product_snapshot JSONB NOT NULL,
  unit_price_minor BIGINT NOT NULL,
  quantity      INT NOT NULL CHECK (quantity > 0),
  line_total_minor BIGINT NOT NULL,
  recommendation_id UUID,
  recommendation_confidence NUMERIC(4,3)
);

CREATE TABLE ledger_entries (
  id          BIGSERIAL PRIMARY KEY,
  txn_id      UUID NOT NULL,
  account     TEXT NOT NULL,
  direction   CHAR(1) NOT NULL CHECK (direction IN ('D','C')),
  amount_minor BIGINT NOT NULL CHECK (amount_minor > 0),
  currency    CHAR(3) NOT NULL,
  ref_type    TEXT NOT NULL,
  ref_id      UUID NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);