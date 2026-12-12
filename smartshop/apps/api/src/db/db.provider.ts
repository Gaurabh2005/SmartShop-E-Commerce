import { Injectable } from '@nestjs/common';
import { Kysely, PostgresDialect } from 'kysely';
import { Pool } from 'pg';

export type Db = Kysely<any>;

@Injectable()
export class DbProvider {
  private readonly kyselyDb: Db;

  constructor() {
    const pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 10,
    });

    this.kyselyDb = new Kysely<any>({
      dialect: new PostgresDialect({ pool }),
    });
  }

  getDb(): Db {
    return this.kyselyDb;
  }
}
