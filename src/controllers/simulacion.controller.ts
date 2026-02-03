import { Controller, Post, Get, Body, Param, ParseUUIDPipe, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { SimulacionService } from '../services/simulacion.service';
import { SimulacionRequestDTO } from '../dtos/simulacion-request.dto';
import { SimulacionResponseDTO, SimulacionErrorDTO, SimulacionListDTO } from '../dtos/simulacion-response.dto';

@ApiTags('simulaciones')
@Controller('simulaciones')
export class SimulacionController {
  constructor(private readonly simulacionService: SimulacionService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED) // Garantiza el retorno 201
  @ApiOperation({ 
    summary: 'Realizar una simulación de inversión',
    description: 'Ejecuta el algoritmo Greedy para optimizar la compra de productos con el capital disponible.' 
  })
  @ApiResponse({ status: 201, description: 'Simulación realizada exitosamente', type: SimulacionResponseDTO })
  @ApiResponse({ status: 400, description: 'Fondos insuficientes o datos de entrada inválidos', type: SimulacionErrorDTO })
  @ApiResponse({ status: 404, description: 'Usuario no encontrado' })
  async simular(@Body() request: SimulacionRequestDTO): Promise<SimulacionResponseDTO | SimulacionErrorDTO> {
    // La estructura se mantiene intacta, enviando el DTO al service
    return this.simulacionService.simular(request);
  }

  @Get(':usuarioId')
  @ApiOperation({ summary: 'Consultar historial de simulaciones de un usuario' })
  @ApiParam({ name: 'usuarioId', description: 'ID del usuario en formato UUID v4', example: '30b6e912-009d-11f1-bf23-c4c6e6945662' })
  @ApiResponse({ status: 200, description: 'Lista de simulaciones obtenida con éxito', type: [SimulacionListDTO] })
  @ApiResponse({ status: 400, description: 'Formato de UUID inválido' })
  // ParseUUIDPipe asegura que el ID sea válido antes de entrar al Service
  async findByUsuario(@Param('usuarioId', new ParseUUIDPipe()) usuarioId: string): Promise<SimulacionListDTO[]> {
    return this.simulacionService.findByUsuario(usuarioId);
  }
}