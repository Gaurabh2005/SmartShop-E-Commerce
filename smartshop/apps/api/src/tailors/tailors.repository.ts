import { Injectable, BadRequestException, Inject } from '@nestjs/common';
import { sql } from 'kysely';
import type { Db } from '../db/db.provider';

export interface NearbyTailorQuery {
  lat: number;
  lng: number;
  radiusKm: number;
  serviceType?: string;
  specialty?: string;
  minRating?: number;
  sort?: 'distance' | 'rating' | 'price';
  limit: number;
}

@Injectable()
export class TailorsRepository {
  constructor(@Inject('DB_CONNECTION') private readonly db: Db) {}

  async findNearby(q: NearbyTailorQuery) {
    if (Math.abs(q.lat) > 90 || Math.abs(q.lng) > 180) {
      throw new BadRequestException('Invalid coordinates');
    }
    const radiusKm = q.radiusKm || 25;

    const { rows } = await sql<any>`
      WITH calculated AS (
        SELECT
          t.id,
          t.slug,
          t.shop_name AS "shopName",
          t.rating_avg AS "ratingAvg",
          t.rating_count AS "ratingCount",
          t.specialties,
          t.price_from_minor::text AS "priceFromMinor",
          t.avg_turnaround_days AS "avgTurnaroundDays",
          t.does_home_visit AS "doesHomeVisit",
          t.lat,
          t.lng,
          (
            6371 * acos(
              least(1.0, greatest(-1.0,
                cos(radians(${q.lat})) * cos(radians(t.lat)) *
                cos(radians(t.lng) - radians(${q.lng})) +
                sin(radians(${q.lat})) * sin(radians(t.lat))
              ))
            )
          ) AS "distanceKm"
        FROM tailors t
        WHERE t.is_active = true
          AND t.verification_status = 'VERIFIED'
          AND (${q.specialty ?? null}::text IS NULL OR ${q.specialty ?? null} = ANY(t.specialties))
          AND (${q.minRating ?? null}::numeric IS NULL OR t.rating_avg >= ${q.minRating ?? null}::numeric)
      )
      SELECT *
      FROM calculated
      WHERE "distanceKm" <= ${radiusKm}
      ORDER BY "distanceKm" ASC
      LIMIT ${q.limit || 20}
    `.execute(this.db);

    return rows.map((r: any) => ({
      ...r,
      distanceKm: Number(Number(r.distanceKm).toFixed(2)),
    }));
  }
}
