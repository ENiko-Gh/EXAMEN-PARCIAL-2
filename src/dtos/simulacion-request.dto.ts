import { ApiProperty } from '@nestjs/swagger';
import { IsUUID, IsNumber, IsArray, ValidateNested, Min, IsString, IsNotEmpty } from 'class-validator';
import { Type } from 'class-transformer';

export class ProductoCandidatoDTO {
  @ApiProperty({ example: 'Fondo Acciones Tech', description: 'Nombre del producto financiero' })
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @ApiProperty({ example: 1000.00, description: 'Costo de adquisición' })
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0.01) // Un precio de 0 podría romper la división de eficiencia
  precio: number;

  @ApiProperty({ example: 8.50, description: 'Porcentaje de retorno esperado' })
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  porcentaje_ganancia: number;
}

export class SimulacionRequestDTO {
  @ApiProperty({ 
    example: '30b6e912-009d-11f1-bf23-c4c6e6945662', 
    description: 'ID único del usuario en formato UUID' 
  })
  @IsUUID()
  usuario_id: string;

  @ApiProperty({ example: 3000.00, description: 'Capital total a invertir' })
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  capital_disponible: number;

  @ApiProperty({ 
    type: [ProductoCandidatoDTO], 
    description: 'Lista de productos candidatos para la simulación' 
  })
  @IsArray()
  @IsNotEmpty()
  @ValidateNested({ each: true })
  @Type(() => ProductoCandidatoDTO) // Crucial para que class-validator entre al objeto anidado
  productos: ProductoCandidatoDTO[];
}