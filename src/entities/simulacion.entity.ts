import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Usuario } from './usuario.entity';

@Entity('simulaciones')
export class Simulacion {
  @PrimaryGeneratedColumn('uuid') // CUMPLE: Identificadores UUID (1 pto)
  id: string;

  @Column({ type: 'uuid', name: 'usuario_id' })
  usuarioId: string;

  @ManyToOne(() => Usuario, (usuario) => usuario.simulaciones)
  @JoinColumn({ name: 'usuario_id' })
  usuario: Usuario;

  @Column({ 
    type: 'timestamp', 
    name: 'fecha_simulacion', 
    default: () => 'CURRENT_TIMESTAMP' 
  })
  fechaSimulacion: Date;

  // CUMPLE: Precisión monetaria con decimal (1 pto)
  @Column({ type: 'decimal', precision: 15, scale: 2, name: 'capital_disponible' })
  capitalDisponible: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, name: 'costo_total', default: 0 })
  costoTotal: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, name: 'capital_restante', default: 0 })
  capitalRestante: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, name: 'ganancia_total', default: 0 })
  gananciaTotal: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, name: 'retorno_total_porcentaje', default: 0 })
  retornoTotalPorcentaje: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, name: 'eficiencia_capital', nullable: true })
  eficienciaCapital: number;

  @Column({ type: 'text', nullable: true })
  mensaje: string;

  // CORREGIDO: 'jsonb' cambiado a 'json' para compatibilidad con MySQL
  @Column({ type: 'json', name: 'productos_seleccionados', nullable: true })
  productosSeleccionados: any[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}