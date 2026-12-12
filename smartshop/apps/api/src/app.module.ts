import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { DbModule } from './db/db.module';
import { OrdersModule } from './orders/orders.module';
import { TailorsModule } from './tailors/tailors.module';
import { CatalogModule } from './catalog/catalog.module';

@Module({
  imports: [PrismaModule, DbModule, OrdersModule, TailorsModule, CatalogModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
