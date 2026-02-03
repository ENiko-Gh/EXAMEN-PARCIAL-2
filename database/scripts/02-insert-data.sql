-- ============================================
-- ANDESFIN - SCRIPT DE DATOS INICIALES
-- ============================================

-- Insertar usuarios (mínimo 5)
INSERT INTO usuarios (id, nombre, email, capital_disponible) VALUES
('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'Juan Pérez', 'juan.perez@email.com', 5000.00),
('b2c3d4e5-f6g7-8901-bcde-f23456789012', 'María García', 'maria.garcia@email.com', 8000.00),
('c3d4e5f6-g7h8-9012-cdef-345678901234', 'Carlos López', 'carlos.lopez@email.com', 500.00),
('d4e5f6g7-h8i9-0123-defg-456789012345', 'Ana Martínez', 'ana.martinez@email.com', 4000.00),
('e5f6g7h8-i9j0-1234-efgh-567890123456', 'Luis Rodríguez', 'luis.rodriguez@email.com', 10000.00),
('f6g7h8i9-j0k1-2345-fghi-678901234567', 'Patricia Sánchez', 'patricia.sanchez@email.com', 3000.00),
('g7h8i9j0-k1l2-3456-ghij-789012345678', 'Roberto Torres', 'roberto.torres@email.com', 1500.00)
ON CONFLICT (id) DO NOTHING;

-- Insertar productos financieros (mínimo 8)
INSERT INTO productos_financieros (id, nombre, descripcion, costo, porcentaje_retorno, activo) VALUES
('c3d4e5f6-g7h8-9012-cdef-345678901234', 'Fondo Acciones Tech', 'Fondo de inversión en acciones tecnológicas con alto potencial', 1000.00, 8.50, true),
('d4e5f6g7-h8i9-0123-defg-456789012345', 'Bonos Corporativos AAA', 'Bonos corporativos de alta calificación y bajo riesgo', 500.00, 5.25, true),
('e5f6g7h8-i9j0-1234-efgh-567890123456', 'ETF Global', 'ETF diversificado con exposición a mercados globales', 1500.00, 12.00, true),
('f6g7h8i9-j0k1-2345-fghi-678901234567', 'Fondo de Dividendos', 'Fondo enfocado en acciones con altos dividendos', 800.00, 6.75, true),
('g7h8i9j0-k1l2-3456-ghij-789012345678', 'Bonos del Tesoro', 'Bonos del tesoro de bajo riesgo', 1200.00, 4.50, true),
('h8i9j0k1-l2m3-4567-hijk-890123456789', 'Fondo Conservador', 'Fondo de inversión conservador para perfiles de bajo riesgo', 600.00, 3.25, true),
('i9j0k1l2-m3n4-5678-ijkl-901234567890', 'Fondo Premium', 'Fondo premium con estrategias avanzadas', 3000.00, 15.00, true),
('j0k1l2m3-n4o5-6789-jklm-012345678901', 'Acciones Blue Chip', 'Cartera de acciones de empresas consolidadas', 1200.00, 9.50, true),
('k1l2m3n4-o5p6-7890-klmn-123456789012', 'Cuenta de Ahorro', 'Cuenta de ahorro con rendimiento básico', 0.00, 1.50, true),
('l2m3n4o5-p6q7-8901-lmno-234567890123', 'Fondos Indexados', 'Fondos que replican índices bursátiles', 750.00, 7.25, true)
ON CONFLICT (id) DO NOTHING;

-- Mensaje de confirmación
DO $$
BEGIN
    RAISE NOTICE '✓ Datos iniciales insertados correctamente';
    RAISE NOTICE '  - 7 usuarios creados';
    RAISE NOTICE '  - 10 productos financieros creados';
END $$;
