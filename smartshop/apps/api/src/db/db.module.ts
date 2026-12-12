import { Global, Module } from '@nestjs/common';
import { DbProvider } from './db.provider';

@Global()
@Module({
  providers: [
    DbProvider,
    {
      provide: 'DB_CONNECTION',
      useFactory: (provider: DbProvider) => provider.getDb(),
      inject: [DbProvider],
    },
  ],
  exports: [DbProvider, 'DB_CONNECTION'],
})
export class DbModule {}
