const VentaModel = require('../models/ventaModelFixed');
const UsuarioModel = require('../models/usuarioModel');

const VentaController = {
  // Listar todas las ventas
  listarVentas: (request, response) => {
    VentaModel.obtenerVentas((error, ventas) => {
      if (error) {
        console.error('Error al obtener ventas:', error);
        return response.status(500).json({
          success: false,
          message: 'Error al obtener ventas',
          error: error.message
        });
      }
      response.status(200).json({
        success: true,
        message: 'Ventas obtenidas exitosamente',
        data: ventas,
        count: ventas.length
      });
    });
  },

  // Obtener una venta por ID
  obtenerVentaPorId: (request, response) => {
    const ventaId = request.params.id;

    if (!ventaId || isNaN(ventaId)) {
      return response.status(400).json({
        success: false,
        message: 'ID de venta inválido'
      });
    }

    VentaModel.obtenerVentaPorId(ventaId, (error, venta) => {
      if (error) {
        console.error('Error al obtener venta:', error);
        return response.status(500).json({
          success: false,
          message: 'Error al obtener venta',
          error: error.message
        });
      }
      if (!venta) {
        return response.status(404).json({
          success: false,
          message: 'Venta no encontrada'
        });
      }
      response.status(200).json({
        success: true,
        message: 'Venta obtenida exitosamente',
        data: venta
      });
    });
  },

  // Crear una nueva venta
  crearVenta: (request, response) => {
    // Obtener el siguiente código de reserva automáticamente
    VentaModel.obtenerSiguienteCodigoReserva((errorCodigo, siguienteCodigo) => {
      if (errorCodigo) {
        console.error('Error al obtener siguiente código:', errorCodigo);
        return response.status(500).json({
          success: false,
          message: 'Error al generar código de reserva'
        });
      }

      const nuevaVenta = {
        reservationCode: siguienteCodigo,
        clientName: request.body.clientName,
        saleAmount: parseFloat(request.body.saleAmount),
        commission: parseFloat(request.body.saleAmount) * 0.3, // 30% de comisión
        advisorName: request.body.advisorName,
        advisorId: parseInt(request.body.advisorId) || 1,
        saleDate: request.body.saleDate || new Date().toISOString().split('T')[0]
      };

      // Validar campos requeridos
      if (!nuevaVenta.clientName || isNaN(nuevaVenta.saleAmount) || !nuevaVenta.advisorName) {
        return response.status(400).json({
          success: false,
          message: 'Campos obligatorios: clientName, saleAmount, advisorName'
        });
      }

      VentaModel.crearVenta(nuevaVenta, (error, ventaCreada) => {
        if (error) {
          console.error('Error al crear venta:', error);
          return response.status(500).json({
            success: false,
            message: 'Error al crear venta',
            error: error.message
          });
        }
        response.status(201).json({
          success: true,
          message: 'Venta creada exitosamente',
          data: {
            id: ventaCreada.id_venta,
            reservationCode: siguienteCodigo
          }
        });
      });
    });
  },

  // Actualizar una venta existente
  actualizarVenta: (request, response) => {
    const ventaId = request.params.id;
    const datosActualizados = {
      client_name: request.body.clientName,
      sale_amount: parseFloat(request.body.saleAmount),
      commission: request.body.saleAmount ? parseFloat(request.body.saleAmount) * 0.3 : undefined,
      advisor_name: request.body.advisorName,
      sale_date: request.body.saleDate
    };

    // Validar ID
    if (!ventaId || isNaN(ventaId)) {
      return response.status(400).json({
        success: false,
        message: 'ID de venta inválido'
      });
    }

    VentaModel.actualizarVenta(ventaId, datosActualizados, (error) => {
      if (error) {
        console.error('Error al actualizar venta:', error);
        return response.status(500).json({
          success: false,
          message: 'Error al actualizar venta',
          error: error.message
        });
      }
      response.status(200).json({
        success: true,
        message: 'Venta actualizada exitosamente'
      });
    });
  },

  // Eliminar una venta
  eliminarVenta: (request, response) => {
    const ventaId = request.params.id;

    if (!ventaId || isNaN(ventaId)) {
      return response.status(400).json({
        success: false,
        message: 'ID de venta inválido'
      });
    }

    VentaModel.eliminarVenta(ventaId, (error) => {
      if (error) {
        console.error('Error al eliminar venta:', error);
        return response.status(500).json({
          success: false,
          message: 'Error al eliminar venta',
          error: error.message
        });
      }
      response.status(200).json({
        success: true,
        message: 'Venta eliminada exitosamente'
      });
    });
  }
};

module.exports = VentaController;