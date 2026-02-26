import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-page1',
  imports: [CommonModule, FormsModule],
  templateUrl: './page1.html',
  styleUrl: './page1.css',
})
export class Page1 {
  materia: string = '';
  materias: string[] = [];

  addMateria() {
    if (this.materia.trim() !== '') {
      this.materias.push(this.materia);
      console.log([...this.materias]);
      this.materia = '';
    }
  }

  limpiarMaterias() {
    this.materias = [];
    console.log([...this.materias]);
    this.materia = '';
  }

}