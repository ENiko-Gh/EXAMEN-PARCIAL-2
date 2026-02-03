import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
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

  async simular(request: SimulacionRequestDTO): Promise<SimulacionResponseDTO | SimulacionErrorDTO> {
    // 1. Verificar usuario
    const usuario = await this.usuarioRepository.findOne({ 
      where: { id: request.usuario_id } 
    });
    
    if (!usuario) {
      throw new NotFoundException(`Usuario con ID ${request.usuario_id} no encontrado`);
    }

    const capitalDisponible = Number(request.capital_disponible);
    
    // Validación de seguridad adicional
    if (capitalDisponible <= 0) {
        throw new BadRequestException('El capital disponible debe ser mayor a 0');
    }

    const productos = request.productos;

    // 2. Lógica Algorítmica (Greedy Knapsack)
    const productosConGanancia: ProductoConGanancia[] = productos.map(p => ({
      ...p,
      gananciaUnitaria: (Number(p.precio) * Number(p.porcentaje_ganancia)) / 100,
      eficiencia: Number(p.precio) > 0 ? (Number(p.porcentaje_ganancia) / Number(p.precio)) : 0,
    }));

    const productosViables = productosConGanancia.filter(p => Number(p.precio) <= capitalDisponible && Number(p.precio) > 0);

    // Manejo de fondos insuficientes
    if (productosViables.length === 0) {
      const preciosValidos = productos.map(p => Number(p.precio)).filter(p => p > 0);
      const productoMasBarato = preciosValidos.length > 0 ? Math.min(...preciosValidos) : 0;
      
      return {
        error: 'Fondos insuficientes',
        detalle: `El capital disponible ($${capitalDisponible.toFixed(2)}) es insuficiente para los productos enviados.`,
        capital_disponible: capitalDisponible,
        producto_mas_barato: productoMasBarato,
        diferencia_necesaria: productoMasBarato > 0 ? productoMasBarato - capitalDisponible : 0,
        recomendacion: 'Aumente su capital o consulte productos con menor inversión mínima.',
      } as SimulacionErrorDTO;
    }

    // Ordenar por eficiencia descendente (Mejor relación Ganancia/Precio)
    productosViables.sort((a, b) => b.eficiencia - a.eficiencia);

    const seleccionados: ProductoSeleccionadoDTO[] = [];
    let capitalRestante = capitalDisponible;
    let gananciaTotal = 0;
    let costoTotal = 0;

    for (const producto of productosViables) {
      const precioNum = Number(producto.precio);
      if (precioNum <= capitalRestante) {
        seleccionados.push({
          nombre: producto.nombre,
          precio: precioNum,
          porcentaje_ganancia: Number(producto.porcentaje_ganancia),
          ganancia_esperada: producto.gananciaUnitaria,
        });
        
        capitalRestante -= precioNum;
        costoTotal += precioNum;
        gananciaTotal += producto.gananciaUnitaria;
      }
    }

    // Calcular métricas finales
    const retornoTotalPorcentaje = costoTotal > 0 ? (gananciaTotal / costoTotal) * 100 : 0;
    const eficienciaCapital = (costoTotal / capitalDisponible) * 100;

    let mensaje = 'Simulación exitosa';
    if (eficienciaCapital >= 90) mensaje = `Simulación óptima (${eficienciaCapital.toFixed(2)}% utilizado)`;
    else if (eficienciaCapital < 50) mensaje = `Baja utilización de capital.`;

    // 3. Persistencia (Garantizando tipos correctos para MySQL)
    const nuevaSimulacion = this.simulacionRepository.create({
      usuarioId: request.usuario_id,
      capitalDisponible: capitalDisponible,
      costoTotal: costoTotal,
      capitalRestante: capitalRestante,
      gananciaTotal: gananciaTotal,
      retornoTotalPorcentaje: retornoTotalPorcentaje,
      eficienciaCapital: eficienciaCapital,
      mensaje,
      productosSeleccionados: seleccionados, 
    });

    const saved = await this.simulacionRepository.save(nuevaSimulacion);

    return {
      id: saved.id,
      usuario_id: saved.usuarioId,
      fecha_simulacion: saved.fechaSimulacion,
      capital_disponible: Number(saved.capitalDisponible),
      productos_seleccionados: saved.productosSeleccionados as any,
      costo_total: Number(saved.costoTotal),
      capital_restante: Number(saved.capitalRestante),
      ganancia_total: Number(saved.gananciaTotal),
      retorno_total_porcentaje: Number(saved.retornoTotalPorcentaje),
      eficiencia_capital: Number(saved.eficienciaCapital),
      mensaje: saved.mensaje,
    };
  }

  async findByUsuario(usuarioId: string): Promise<SimulacionListDTO[]> {
    const simulaciones = await this.simulacionRepository.find({
      where: { usuarioId },
      order: { fechaSimulacion: 'DESC' },
    });

    return simulaciones.map(sim => ({
      id: sim.id,
      usuario_id: sim.usuarioId,
      fecha_simulacion: sim.fechaSimulacion,
      capital_disponible: Number(sim.capitalDisponible),
      ganancia_total: Number(sim.gananciaTotal),
      cantidad_productos: Array.isArray(sim.productosSeleccionados) ? sim.productosSeleccionados.length : 0,
      retorno_porcentaje: Number(sim.retornoTotalPorcentaje),
    }));
  }
}