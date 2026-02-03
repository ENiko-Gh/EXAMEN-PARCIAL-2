import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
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
