import { Injectable } from '@angular/core';

export interface Estudiante {
  codigo: string;
  apellido: string;
  nombre: string;
  carrera: string;
  promedio: number;
  cursosDesaprobados: number;
  tipoMatricula: number;
}

export interface ResultadoEvaluacion {
  datosEstudiante: Estudiante;
  estado: string;
  beneficios: string[];
  mensajesEspeciales: string[];
}

@Injectable({
  providedIn: 'root'
})
export class EvaluacionService {

  evaluarMatricula(est: Estudiante): ResultadoEvaluacion {
    let estado = '';
    let beneficios: string[] = [];
    let mensajesEspeciales: string[] = [];

    // Validación especial (más de 3 cursos desaprobados)
    if (est.cursosDesaprobados > 3) {
      mensajesEspeciales.push("El estudiante deberá asistir a nivelación académica");
      if (est.promedio < 10) {
        mensajesEspeciales.push("El estudiante se encuentra en riesgo de suspensión académica");
      }
    }

    // Evaluación según tipo de matrícula
    switch (est.tipoMatricula) {
      case 1: // Regular
        if (est.promedio >= 14) {
          estado = "Matrícula aprobada";
          if (est.cursosDesaprobados === 0) {
            beneficios.push("Acceso a talleres gratuitos");
          }
        } else {
          estado = "Matrícula observada";
        }
        break;

      case 2: // Becado
        if (est.promedio >= 16) {
          estado = "Beca renovada";
          if (est.cursosDesaprobados === 0) {
            beneficios.push("Exoneración de materiales");
          }
        } else {
          estado = "Pérdida de beca";
        }
        break;

      case 3: // Traslado Externo
        if (est.promedio >= 15) {
          estado = "Traslado aprobado";
          if (est.cursosDesaprobados < 2) {
            beneficios.push("Convalidación automática parcial");
          }
        } else {
          estado = "Traslado en evaluación";
        }
        break;

      default:
        estado = "Tipo de matrícula no válido";
    }

    return {
      datosEstudiante: est,
      estado,
      beneficios,
      mensajesEspeciales
    };
  }
}