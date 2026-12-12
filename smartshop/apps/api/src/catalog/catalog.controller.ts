import { Controller, Get } from '@nestjs/common';
import { CatalogService } from './catalog.service';

@Controller('api/v1/products')
export class CatalogController {
  constructor(private readonly catalogService: CatalogService) {}

  @Get()
  async getProducts() {
    return this.catalogService.getActiveProducts();
  }
}
