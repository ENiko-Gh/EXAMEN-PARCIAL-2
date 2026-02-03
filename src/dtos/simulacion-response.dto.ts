import { ApiProperty } from '@nestjs/swagger';

export class ProductoSeleccionadoDTO {
  @ApiProperty({ example: 'ETF Global' })
  nombre: string;

  @ApiProperty({ example: 1500.00 })
  precio: number;

  @ApiProperty({ example: 12.00 })
  porcentaje_ganancia: number;

  @ApiProperty({ example: 180.00 })
  ganancia_esperada: number;
}

export class SimulacionResponseDTO {
  @ApiProperty({ example: 'f6g7h8i9-j0k1-2345-fghi-678901234567' })
  id: string;

  @ApiProperty({ example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890' })
  usuario_id: string;

  @ApiProperty({ example: '2024-01-15T10:30:00Z' })
  fecha_simulacion: Date;

  @ApiProperty({ example: 3000.00 })
  capital_disponible: number;

  @ApiProperty({ type: [ProductoSeleccionadoDTO] })
  productos_seleccionados: ProductoSeleccionadoDTO[];

  @ApiProperty({ example: 2500.00 })
  costo_total: number;

  @ApiProperty({ example: 500.00 })
  capital_restante: number;

  @ApiProperty({ example: 265.00 })
  ganancia_total: number;

  @ApiProperty({ example: 10.60 })
  retorno_total_porcentaje: number;

  @ApiProperty({ example: 83.33, required: false })
  eficiencia_capital?: number;

  @ApiProperty({ example: 'Simulación exitosa con ganancias óptimas' })
  mensaje: string;
}

export class SimulacionErrorDTO {
  @ApiProperty({ example: 'Fondos insuficientes' })
  error: string;

  @ApiProperty({ example: 'El capital disponible ($500.00) es insuficiente...' })
  detalle: string;

  @ApiProperty({ example: 500.00 })
  capital_disponible: number;

  @ApiProperty({ example: 1200.00 })
  producto_mas_barato: number;

  @ApiProperty({ example: 700.00 })
  diferencia_necesaria: number;

  @ApiProperty({ example: 'Aumente su capital o consulte productos con menor inversión mínima.' })
  recomendacion: string;
}

export class SimulacionListDTO {
  @ApiProperty()
  id: string;

  @ApiProperty()
  usuario_id: string;

  @ApiProperty()
  fecha_simulacion: Date;

  @ApiProperty()
  capital_disponible: number;

  @ApiProperty()
  ganancia_total: number;

  @ApiProperty()
  cantidad_productos: number;

  @ApiProperty()
  retorno_porcentaje: number;
}
