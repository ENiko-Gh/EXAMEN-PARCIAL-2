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
