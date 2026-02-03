#!/bin/bash
# Script para generar todos los archivos TypeScript del proyecto AndesFin

BASE_DIR="/home/claude/andesfin-microservice"
cd $BASE_DIR

echo "Generando archivos TypeScript..."

# ==================== ENTITIES ====================

cat > src/entities/usuario.entity.ts << 'EOFTS'
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { Simulacion } from './simulacion.entity';

@Entity('usuarios')
export class Usuario {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 255 })
  nombre: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  email: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, name: 'capital_disponible' })
  capitalDisponible: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @OneToMany(() => Simulacion, (simulacion) => simulacion.usuario)
  simulaciones: Simulacion[];
}
EOFTS

cat > src/entities/producto-financiero.entity.ts << 'EOFTS'
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('productos_financieros')
export class ProductoFinanciero {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 255 })
  nombre: string;

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  costo: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, name: 'porcentaje_retorno' })
  porcentajeRetorno: number;

  @Column({ type: 'boolean', default: true })
  activo: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
EOFTS

cat > src/entities/simulacion.entity.ts << 'EOFTS'
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Usuario } from './usuario.entity';

@Entity('simulaciones')
export class Simulacion {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid', name: 'usuario_id' })
  usuarioId: string;

  @ManyToOne(() => Usuario, (usuario) => usuario.simulaciones)
  @JoinColumn({ name: 'usuario_id' })
  usuario: Usuario;

  @Column({ type: 'timestamp', name: 'fecha_simulacion', default: () => 'CURRENT_TIMESTAMP' })
  fechaSimulacion: Date;

  @Column({ type: 'decimal', precision: 10, scale: 2, name: 'capital_disponible' })
  capitalDisponible: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, name: 'costo_total', default: 0 })
  costoTotal: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, name: 'capital_restante', default: 0 })
  capitalRestante: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, name: 'ganancia_total', default: 0 })
  gananciaTotal: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, name: 'retorno_total_porcentaje', default: 0 })
  retornoTotalPorcentaje: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, name: 'eficiencia_capital', nullable: true })
  eficienciaCapital: number;

  @Column({ type: 'text', nullable: true })
  mensaje: string;

  @Column({ type: 'jsonb', name: 'productos_seleccionados', default: '[]' })
  productosSeleccionados: any[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
EOFTS

echo "✓ Entidades creadas"

# ==================== DTOS ====================

cat > src/dtos/usuario.dto.ts << 'EOFTS'
import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEmail, IsNumber, IsUUID, Min } from 'class-validator';

export class UsuarioDTO {
  @ApiProperty({ example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890' })
  @IsUUID()
  id: string;

  @ApiProperty({ example: 'Juan Pérez' })
  @IsString()
  nombre: string;

  @ApiProperty({ example: 'juan.perez@email.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 5000.00 })
  @IsNumber()
  @Min(0)
  capital_disponible: number;
}

export class CreateUsuarioDTO {
  @ApiProperty({ example: 'Juan Pérez' })
  @IsString()
  nombre: string;

  @ApiProperty({ example: 'juan.perez@email.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 5000.00 })
  @IsNumber()
  @Min(0)
  capital_disponible: number;
}
EOFTS

cat > src/dtos/producto.dto.ts << 'EOFTS'
import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, IsBoolean, IsUUID, Min } from 'class-validator';

export class ProductoDTO {
  @ApiProperty({ example: 'c3d4e5f6-g7h8-9012-cdef-345678901234' })
  @IsUUID()
  id: string;

  @ApiProperty({ example: 'Fondo Acciones Tech' })
  @IsString()
  nombre: string;

  @ApiProperty({ example: 'Fondo de inversión en acciones tecnológicas' })
  @IsString()
  descripcion: string;

  @ApiProperty({ example: 1000.00 })
  @IsNumber()
  @Min(0)
  costo: number;

  @ApiProperty({ example: 8.50 })
  @IsNumber()
  @Min(0)
  porcentaje_retorno: number;

  @ApiProperty({ example: true })
  @IsBoolean()
  activo: boolean;
}
EOFTS

cat > src/dtos/simulacion-request.dto.ts << 'EOFTS'
import { ApiProperty } from '@nestjs/swagger';
import { IsUUID, IsNumber, IsArray, ValidateNested, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class ProductoCandidatoDTO {
  @ApiProperty({ example: 'Fondo Acciones Tech' })
  nombre: string;

  @ApiProperty({ example: 1000.00 })
  @IsNumber()
  @Min(0)
  precio: number;

  @ApiProperty({ example: 8.50 })
  @IsNumber()
  @Min(0)
  porcentaje_ganancia: number;
}

export class SimulacionRequestDTO {
  @ApiProperty({ example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890' })
  @IsUUID()
  usuario_id: string;

  @ApiProperty({ example: 3000.00 })
  @IsNumber()
  @Min(0)
  capital_disponible: number;

  @ApiProperty({ type: [ProductoCandidatoDTO] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ProductoCandidatoDTO)
  productos: ProductoCandidatoDTO[];
}
EOFTS

cat > src/dtos/simulacion-response.dto.ts << 'EOFTS'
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
EOFTS

echo "✓ DTOs creados"

# Continuará en la parte 2...
echo "Archivos TypeScript base creados (parte 1)"
EOFTS

chmod +x generate_files_part1.sh
echo "✓ Script parte 1 creado"
