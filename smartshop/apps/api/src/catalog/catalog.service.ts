import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CatalogService {
  constructor(private readonly prisma: PrismaService) {}

  private getProductImage(title: string, currentImage?: string): string {
    const t = (title || '').toLowerCase();
    if (t.includes('jean') || t.includes('denim')) {
      return 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&auto=format&fit=crop';
    }
    if (t.includes('saree')) {
      return 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&auto=format&fit=crop';
    }
    if (t.includes('dress')) {
      return 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&auto=format&fit=crop';
    }
    if (t.includes('top') || t.includes('puff')) {
      return 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop';
    }
    if (t.includes('kurta') || t.includes('kurti')) {
      return 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&auto=format&fit=crop';
    }
    if (t.includes('shirt') || t.includes('linen')) {
      return 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&auto=format&fit=crop';
    }
    return currentImage && !currentImage.includes('1515886657613')
      ? currentImage
      : 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&auto=format&fit=crop';
  }

  async findAll() {
    const prods = await this.prisma.products.findMany({
      include: {
        product_variants: true,
        sellers: true,
        categories: true,
      },
      orderBy: { created_at: 'desc' },
    });

    return prods.map((p: any) => {
      const v0 = p.product_variants?.[0];
      const seasons = ['winter', 'autumn', 'spring', 'summer'].filter((s) =>
        p.style_tags?.includes(s)
      );

      const mappedImg = this.getProductImage(p.title || p.name, p.primary_image_url || p.image);

      return {
        ...p,
        name: p.title || p.name,
        image: mappedImg,
        primary_image_url: mappedImg,
        variants: (p.product_variants || []).map((v: any) => ({
          ...v,
        })),
        colorSeason: seasons,
      };
    });
  }

  async getActiveProducts() {
    return this.findAll();
  }
}