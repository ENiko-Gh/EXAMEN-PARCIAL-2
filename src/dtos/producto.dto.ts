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
