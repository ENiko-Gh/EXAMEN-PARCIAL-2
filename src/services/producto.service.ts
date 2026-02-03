import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProductoFinanciero } from '../entities/producto-financiero.entity';
import { ProductoDTO } from '../dtos/producto.dto';

@Injectable()
export class ProductoService {
  constructor(
    @InjectRepository(ProductoFinanciero)
    private readonly productoRepository: Repository<ProductoFinanciero>,
  ) {}

  async findAllActive(): Promise<ProductoDTO[]> {
    const productos = await this.productoRepository.find({
      where: { activo: true },
    });
    
    return productos.map(producto => ({
      id: producto.id,
      nombre: producto.nombre,
      descripcion: producto.descripcion,
      costo: parseFloat(producto.costo.toString()),
      porcentaje_retorno: parseFloat(producto.porcentajeRetorno.toString()),
      activo: producto.activo,
    }));
  }

  async findOne(id: string): Promise<ProductoFinanciero> {
    const producto = await this.productoRepository.findOne({ where: { id } });
    
    if (!producto) {
      throw new NotFoundException(`Producto con ID ${id} no encontrado`);
    }
    
    return producto;
  }
}
