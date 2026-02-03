-- ============================================
-- ANDESFIN - SCRIPT DE CREACIÓN DE TABLAS
-- ============================================

-- Habilitar extensión UUID
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Tabla: usuarios
CREATE TABLE IF NOT EXISTS usuarios (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nombre VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    capital_disponible DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla: productos_financieros
CREATE TABLE IF NOT EXISTS productos_financieros (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nombre VARCHAR(255) NOT NULL,
    descripcion TEXT,
    costo DECIMAL(10,2) NOT NULL,
    porcentaje_retorno DECIMAL(5,2) NOT NULL,
    activo BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla: simulaciones
CREATE TABLE IF NOT EXISTS simulaciones (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    usuario_id UUID NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
    fecha_simulacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    capital_disponible DECIMAL(10,2) NOT NULL,
    costo_total DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    capital_restante DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    ganancia_total DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    retorno_total_porcentaje DECIMAL(5,2) NOT NULL DEFAULT 0.00,
    eficiencia_capital DECIMAL(5,2),
    mensaje TEXT,
    productos_seleccionados JSONB NOT NULL DEFAULT '[]',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Índices para mejorar performance
CREATE INDEX idx_usuarios_email ON usuarios(email);
CREATE INDEX idx_productos_activo ON productos_financieros(activo);
CREATE INDEX idx_simulaciones_usuario ON simulaciones(usuario_id);
CREATE INDEX idx_simulaciones_fecha ON simulaciones(fecha_simulacion DESC);

-- Trigger para updated_at en usuarios
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_usuarios_updated_at BEFORE UPDATE ON usuarios
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_productos_updated_at BEFORE UPDATE ON productos_financieros
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
