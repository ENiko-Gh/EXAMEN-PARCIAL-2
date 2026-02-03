#!/usr/bin/env python3
"""
Script para generar todos los archivos del proyecto AndesFin
"""

import os
import json

BASE_DIR = "/home/claude/andesfin-microservice"

# Definir todos los archivos del proyecto
PROJECT_FILES = {

# ========== SERVICES ==========
'src/services/usuario.service.ts': '''import { Injectable, NotFoundException } from '@nestjs/common';
import { InRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Usuario } from '../entities/usuario.entity';
import { CreateUsuarioDTO, UsuarioDTO } from '../dtos/usuario.dto';

@Injectable()
export class UsuarioService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
  ) {}

  async findAll(): Promise<UsuarioDTO[]> {
    const usuarios = await this.usuarioRepository.find();
    
    return usuarios.map(usuario => ({
      id: usuario.id,
      nombre: usuario.nombre,
      email: usuario.email,
      capital_disponible: parseFloat(usuario.capitalDisponible.toString()),
    }));
  }

  async findOne(id: string): Promise<Usuario> {
    const usuario = await this.usuarioRepository.findOne({ where: { id } });
    
    if (!usuario) {
      throw new NotFoundException(`Usuario con ID ${id} no encontrado`);
    }
    
    return usuario;
  }

  async create(createUsuarioDto: CreateUsuarioDTO): Promise<Usuario> {
    const usuario = this.usuarioRepository.create({
      nombre: createUsuarioDto.nombre,
      email: createUsuarioDto.email,
      capitalDisponible: createUsuarioDto.capital_disponible,
    });
    
    return await this.usuarioRepository.save(usuario);
  }
}
''',

'src/services/producto.service.ts': '''import { Injectable, NotFoundException } from '@nestjs/common';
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
''',

'src/services/simulacion.service.ts': '''import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Simulacion } from '../entities/simulacion.entity';
import { Usuario } from '../entities/usuario.entity';
import { SimulacionRequestDTO, ProductoCandidatoDTO } from '../dtos/simulacion-request.dto';
import { 
  SimulacionResponseDTO, 
  ProductoSeleccionadoDTO,
  SimulacionErrorDTO,
  SimulacionListDTO 
} from '../dtos/simulacion-response.dto';

interface ProductoConGanancia extends ProductoCandidatoDTO {
  gananciaUnitaria: number;
  eficiencia: number;
}

@Injectable()
export class SimulacionService {
  constructor(
    @InjectRepository(Simulacion)
    private readonly simulacionRepository: Repository<Simulacion>,
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
  ) {}

  /**
   * Realiza una simulación de inversión optimizada
   * Implementa algoritmo de optimización tipo Knapsack (Mochila)
   */
  async simular(request: SimulacionRequestDTO): Promise<SimulacionResponseDTO | SimulacionErrorDTO> {
    // Verificar que el usuario existe
    const usuario = await this.usuarioRepository.findOne({ 
      where: { id: request.usuario_id } 
    });
    
    if (!usuario) {
      throw new NotFoundException(`Usuario con ID ${request.usuario_id} no encontrado`);
    }

    const capitalDisponible = request.capital_disponible;
    const productos = request.productos;

    // Calcular ganancia unitaria y eficiencia por producto
    const productosConGanancia: ProductoConGanancia[] = productos.map(p => ({
      ...p,
      gananciaUnitaria: (p.precio * p.porcentaje_ganancia) / 100,
      eficiencia: p.precio > 0 ? (p.porcentaje_ganancia / p.precio) : 0,
    }));

    // Filtrar productos viables (precio <= capital)
    const productosViables = productosConGanancia.filter(p => p.precio <= capitalDisponible && p.precio > 0);

    // Si no hay productos viables, retornar error
    if (productosViables.length === 0) {
      const productoMasBarato = Math.min(...productos.map(p => p.precio).filter(p => p > 0));
      
      return {
        error: 'Fondos insuficientes',
        detalle: `El capital disponible ($${capitalDisponible.toFixed(2)}) es insuficiente para adquirir cualquier producto de la lista.`,
        capital_disponible: capitalDisponible,
        producto_mas_barato: productoMasBarato,
        diferencia_necesaria: productoMasBarato - capitalDisponible,
        recomendacion: 'Aumente su capital o consulte productos con menor inversión mínima.',
      };
    }

    // Ordenar por eficiencia (ganancia/precio) descendente
    productosViables.sort((a, b) => b.eficiencia - a.eficiencia);

    // Algoritmo Greedy optimizado para seleccionar productos
    const seleccionados: ProductoSeleccionadoDTO[] = [];
    let capitalRestante = capitalDisponible;
    let gananciaTotal = 0;
    let costoTotal = 0;

    // Primera pasada: seleccionar productos con mejor eficiencia
    for (const producto of productosViables) {
      if (producto.precio <= capitalRestante) {
        seleccionados.push({
          nombre: producto.nombre,
          precio: producto.precio,
          porcentaje_ganancia: producto.porcentaje_ganancia,
          ganancia_esperada: producto.gananciaUnitaria,
        });
        
        capitalRestante -= producto.precio;
        costoTotal += producto.precio;
        gananciaTotal += producto.gananciaUnitaria;
      }
    }

    // Si no se seleccionó nada significativo
    if (seleccionados.length === 0 || gananciaTotal < (capitalDisponible * 0.01)) {
      // Seleccionar al menos el producto más económico viable
      const productoMasEconomico = productosViables[productosViables.length - 1];
      
      const simulacion = this.simulacionRepository.create({
        usuarioId: request.usuario_id,
        capitalDisponible,
        costoTotal: productoMasEconomico.precio,
        capitalRestante: capitalDisponible - productoMasEconomico.precio,
        gananciaTotal: productoMasEconomico.gananciaUnitaria,
        retornoTotalPorcentaje: productoMasEconomico.porcentaje_ganancia,
        eficienciaCapital: ((productoMasEconomico.precio / capitalDisponible) * 100),
        mensaje: 'Simulación con ganancias mínimas. Considere aumentar capital para mejores opciones.',
        productosSeleccionados: [{
          nombre: productoMasEconomico.nombre,
          precio: productoMasEconomico.precio,
          porcentaje_ganancia: productoMasEconomico.porcentaje_ganancia,
          ganancia_esperada: productoMasEconomico.gananciaUnitaria,
        }],
      });

      const saved = await this.simulacionRepository.save(simulacion);

      return {
        id: saved.id,
        usuario_id: saved.usuarioId,
        fecha_simulacion: saved.fechaSimulacion,
        capital_disponible: capitalDisponible,
        productos_seleccionados: saved.productosSeleccionados,
        costo_total: parseFloat(saved.costoTotal.toString()),
        capital_restante: parseFloat(saved.capitalRestante.toString()),
        ganancia_total: parseFloat(saved.gananciaTotal.toString()),
        retorno_total_porcentaje: parseFloat(saved.retornoTotalPorcentaje.toString()),
        mensaje: saved.mensaje,
      };
    }

    // Calcular retorno total porcentaje
    const retornoTotalPorcentaje = costoTotal > 0 ? (gananciaTotal / costoTotal) * 100 : 0;
    
    // Calcular eficiencia de capital
    const eficienciaCapital = (costoTotal / capitalDisponible) * 100;

    // Determinar mensaje según eficiencia
    let mensaje = 'Simulación exitosa con ganancias óptimas';
    if (eficienciaCapital >= 90) {
      mensaje = `Simulación óptima con alta eficiencia de capital (${eficienciaCapital.toFixed(2)}% utilizado)`;
    } else if (eficienciaCapital < 50) {
      mensaje = `Simulación con baja utilización de capital (${eficienciaCapital.toFixed(2)}% utilizado). Considere productos adicionales.`;
    }

    // Persistir la simulación
    const simulacion = this.simulacionRepository.create({
      usuarioId: request.usuario_id,
      capitalDisponible,
      costoTotal,
      capitalRestante,
      gananciaTotal,
      retornoTotalPorcentaje,
      eficienciaCapital,
      mensaje,
      productosSeleccionados: seleccionados,
    });

    const saved = await this.simulacionRepository.save(simulacion);

    return {
      id: saved.id,
      usuario_id: saved.usuarioId,
      fecha_simulacion: saved.fechaSimulacion,
      capital_disponible: capitalDisponible,
      productos_seleccionados: seleccionados,
      costo_total: costoTotal,
      capital_restante: capitalRestante,
      ganancia_total: gananciaTotal,
      retorno_total_porcentaje: retornoTotalPorcentaje,
      eficiencia_capital: eficienciaCapital,
      mensaje,
    };
  }

  /**
   * Obtener simulaciones por usuario
   */
  async findByUsuario(usuarioId: string): Promise<SimulacionListDTO[]> {
    const simulaciones = await this.simulacionRepository.find({
      where: { usuarioId },
      order: { fechaSimulacion: 'DESC' },
    });

    return simulaciones.map(sim => ({
      id: sim.id,
      usuario_id: sim.usuarioId,
      fecha_simulacion: sim.fechaSimulacion,
      capital_disponible: parseFloat(sim.capitalDisponible.toString()),
      ganancia_total: parseFloat(sim.gananciaTotal.toString()),
      cantidad_productos: Array.isArray(sim.productosSeleccionados) ? sim.productosSeleccionados.length : 0,
      retorno_porcentaje: parseFloat(sim.retornoTotalPorcentaje.toString()),
    }));
  }
}
''',

# ========== CONTROLLERS ==========
'src/controllers/usuario.controller.ts': '''import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { UsuarioService } from '../services/usuario.service';
import { UsuarioDTO, CreateUsuarioDTO } from '../dtos/usuario.dto';

@ApiTags('usuarios')
@Controller('usuarios')
export class UsuarioController {
  constructor(private readonly usuarioService: UsuarioService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todos los usuarios' })
  @ApiResponse({ status: 200, description: 'Lista de usuarios', type: [UsuarioDTO] })
  async findAll(): Promise<UsuarioDTO[]> {
    return this.usuarioService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener usuario por ID' })
  @ApiResponse({ status: 200, description: 'Usuario encontrado', type: UsuarioDTO })
  @ApiResponse({ status: 404, description: 'Usuario no encontrado' })
  async findOne(@Param('id') id: string) {
    return this.usuarioService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Crear nuevo usuario' })
  @ApiResponse({ status: 201, description: 'Usuario creado exitosamente' })
  async create(@Body() createUsuarioDto: CreateUsuarioDTO) {
    return this.usuarioService.create(createUsuarioDto);
  }
}
''',

'src/controllers/producto.controller.ts': '''import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { ProductoService } from '../services/producto.service';
import { ProductoDTO } from '../dtos/producto.dto';

@ApiTags('productos')
@Controller('productos')
export class ProductoController {
  constructor(private readonly productoService: ProductoService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todos los productos activos' })
  @ApiResponse({ status: 200, description: 'Lista de productos', type: [ProductoDTO] })
  async findAll(): Promise<ProductoDTO[]> {
    return this.productoService.findAllActive();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener producto por ID' })
  @ApiResponse({ status: 200, description: 'Producto encontrado', type: ProductoDTO })
  @ApiResponse({ status: 404, description: 'Producto no encontrado' })
  async findOne(@Param('id') id: string) {
    return this.productoService.findOne(id);
  }
}
''',

'src/controllers/simulacion.controller.ts': '''import { Controller, Post, Get, Body, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { SimulacionService } from '../services/simulacion.service';
import { SimulacionRequestDTO } from '../dtos/simulacion-request.dto';
import { SimulacionResponseDTO, SimulacionErrorDTO, SimulacionListDTO } from '../dtos/simulacion-response.dto';

@ApiTags('simulaciones')
@Controller('simulaciones')
export class SimulacionController {
  constructor(private readonly simulacionService: SimulacionService) {}

  @Post()
  @ApiOperation({ summary: 'Realizar una simulación de inversión' })
  @ApiResponse({ status: 201, description: 'Simulación realizada exitosamente', type: SimulacionResponseDTO })
  @ApiResponse({ status: 400, description: 'Fondos insuficientes', type: SimulacionErrorDTO })
  async simular(@Body() request: SimulacionRequestDTO): Promise<SimulacionResponseDTO | SimulacionErrorDTO> {
    return this.simulacionService.simular(request);
  }

  @Get(':usuarioId')
  @ApiOperation({ summary: 'Consultar simulaciones de un usuario' })
  @ApiResponse({ status: 200, description: 'Lista de simulaciones', type: [SimulacionListDTO] })
  async findByUsuario(@Param('usuarioId') usuarioId: string): Promise<SimulacionListDTO[]> {
    return this.simulacionService.findByUsuario(usuarioId);
  }
}
''',

} # End PROJECT_FILES

def create_project():
    """Crear todos los archivos del proyecto"""
    print("🚀 Creando proyecto AndesFin...")
    print("=" * 60)
    
    created_count = 0
    for filepath, content in PROJECT_FILES.items():
        full_path = os.path.join(BASE_DIR, filepath)
        
        # Crear directorios si no existen
        os.makedirs(os.path.dirname(full_path), exist_ok=True)
        
        # Escribir archivo
        with open(full_path, 'w', encoding='utf-8') as f:
            f.write(content)
        
        created_count += 1
        print(f"✓ {filepath}")
    
    print("=" * 60)
    print(f"✅ {created_count} archivos creados exitosamente!")
    print("\n📁 Estructura del proyecto lista")
    print("📝 Próximo paso: Crear README.md")

if __name__ == '__main__':
    create_project()
