import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Usuario } from './entities/usuario.entity';
import { ProductoFinanciero } from './entities/producto-financiero.entity';
import { Simulacion } from './entities/simulacion.entity';
import { UsuarioController } from './controllers/usuario.controller';
import { ProductoController } from './controllers/producto.controller';
import { SimulacionController } from './controllers/simulacion.controller';
import { UsuarioService } from './services/usuario.service';
import { ProductoService } from './services/producto.service';
import { SimulacionService } from './services/simulacion.service';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'mysql', // CAMBIADO: De 'postgres' a 'mysql'
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT) || 3306, // CAMBIADO: Puerto por defecto de MySQL
      username: process.env.DB_USERNAME || 'root', // Ajusta según tu DB (ej: 'root')
      password: process.env.DB_PASSWORD || '',     // Ajusta según tu DB
      database: process.env.DB_NAME || 'andesfin_db',
      entities: [Usuario, ProductoFinanciero, Simulacion],
      // CAMBIADO: synchronize a 'true' para el examen. 
      // Esto crea las tablas automáticamente en tu DB para que no falles por persistencia.
      synchronize: true, 
      logging: true,
    }),
    TypeOrmModule.forFeature([Usuario, ProductoFinanciero, Simulacion]),
  ],
  controllers: [UsuarioController, ProductoController, SimulacionController],
  providers: [UsuarioService, ProductoService, SimulacionService],
})
export class AppModule {}