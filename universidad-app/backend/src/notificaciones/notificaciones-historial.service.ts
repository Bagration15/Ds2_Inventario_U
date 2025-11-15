import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Notificacion, NotificacionDocument } from './schemas/notificacion.schema';

@Injectable()
export class NotificacionesHistorialService {
  constructor(
    @InjectModel(Notificacion.name) private notificacionModel: Model<NotificacionDocument>,
  ) {}

  async crearRegistro(notificacionData: {
    docente: string;
    curso?: string;
    emailDestinatario: string;
    nombreDocente: string;
    nombreCurso?: string;
    fechaClase: Date;
    motivo: 'falta' | 'sin_registro';
    estado: 'enviado' | 'error';
    mensajeError?: string;
    notificacionAdministrador?: boolean;
    emailAdministrador?: string;
    tipoRegistro?: 'notificacion' | 'asistencia_registrada';
  }): Promise<NotificacionDocument> {
    const notificacion = new this.notificacionModel(notificacionData);
    return notificacion.save();
  }

  async findAll(filtros?: {
    docente?: string;
    fechaDesde?: Date;
    fechaHasta?: Date;
    motivo?: 'falta' | 'sin_registro';
    estado?: 'enviado' | 'error';
  }): Promise<NotificacionDocument[]> {
    const query: any = {};

    if (filtros?.docente) {
      query.docente = filtros.docente;
    }

    if (filtros?.fechaDesde || filtros?.fechaHasta) {
      query.fechaClase = {};
      if (filtros.fechaDesde) {
        query.fechaClase.$gte = filtros.fechaDesde;
      }
      if (filtros.fechaHasta) {
        query.fechaClase.$lte = filtros.fechaHasta;
      }
    }

    if (filtros?.motivo) {
      query.motivo = filtros.motivo;
    }

    if (filtros?.estado) {
      query.estado = filtros.estado;
    }

    return this.notificacionModel
      .find(query)
      .populate('docente', 'nombre email')
      .populate('curso', 'nombre codigo')
      .sort({ createdAt: -1 })
      .exec();
  }

  async findById(id: string): Promise<NotificacionDocument> {
    return this.notificacionModel
      .findById(id)
      .populate('docente', 'nombre email')
      .populate('curso', 'nombre codigo')
      .exec();
  }

  async obtenerEstadisticas() {
    const total = await this.notificacionModel.countDocuments().exec();
    const enviadas = await this.notificacionModel.countDocuments({ estado: 'enviado' }).exec();
    const errores = await this.notificacionModel.countDocuments({ estado: 'error' }).exec();
    const porMotivo = await this.notificacionModel.aggregate([
      {
        $group: {
          _id: '$motivo',
          count: { $sum: 1 },
        },
      },
    ]).exec();

    return {
      total,
      enviadas,
      errores,
      porMotivo: porMotivo.reduce((acc, item) => {
        acc[item._id] = item.count;
        return acc;
      }, {}),
    };
  }

  // Obtener notificaciones recientes para dashboard
  async findRecientes(limit: number = 10): Promise<NotificacionDocument[]> {
    return this.notificacionModel
      .find()
      .populate('docente', 'nombre email numeroCedula')
      .populate('curso', 'nombre codigo')
      .sort({ createdAt: -1 })
      .limit(limit)
      .exec();
  }

  // Obtener notificaciones por docente
  async findByDocente(docenteId: string): Promise<NotificacionDocument[]> {
    return this.notificacionModel
      .find({ docente: docenteId, notificacionAdministrador: false })
      .populate('docente', 'nombre email')
      .populate('curso', 'nombre codigo')
      .sort({ createdAt: -1 })
      .exec();
  }

  // Obtener notificaciones del día actual
  async findToday(): Promise<NotificacionDocument[]> {
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    const finDia = new Date();
    finDia.setHours(23, 59, 59, 999);

    return this.notificacionModel
      .find({
        createdAt: {
          $gte: hoy,
          $lte: finDia,
        },
      })
      .populate('docente', 'nombre email numeroCedula')
      .populate('curso', 'nombre codigo')
      .sort({ createdAt: -1 })
      .exec();
  }
}

