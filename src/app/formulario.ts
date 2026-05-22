import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { EvaluacionService, ResultadoEvaluacion, Estudiante } from './evaluacion.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './formulario.component.html',
  styleUrls: ['./formulario.component.css']
})
export class FormularioComponent {
  form: FormGroup;
  resultado: ResultadoEvaluacion | null = null;
  carreras = ['Computación', 'Administración', 'Contabilidad', 'Electrónica'];

  constructor(private fb: FormBuilder, private evaluacionService: EvaluacionService) {
    this.form = this.fb.group({
      codigo: ['', Validators.required],
      apellido: ['', Validators.required],
      nombre: ['', Validators.required],
      carrera: ['', Validators.required],
      promedio: ['', [Validators.required, Validators.min(0), Validators.max(20)]],
      cursosDesaprobados: ['', [Validators.required, Validators.min(0)]],
      tipoMatricula: ['', Validators.required]
    });
  }

  evaluar() {
    if (this.form.valid) {
      const datos: Estudiante = {
        ...this.form.value,
        promedio: Number(this.form.value.promedio),
        cursosDesaprobados: Number(this.form.value.cursosDesaprobados),
        tipoMatricula: Number(this.form.value.tipoMatricula)
      };

      this.resultado = this.evaluacionService.evaluarMatricula(datos);
    }
  }

  limpiar() {
    this.form.reset();
    this.resultado = null;
  }
}