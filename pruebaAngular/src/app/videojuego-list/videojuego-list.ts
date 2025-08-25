import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
/* import { Videojuego } from '../models/videojuego.model'; */
import { Videojuegos } from '../videojuego';

@Component({
  selector: 'app-videojuego-list',
  imports: [CommonModule],
  templateUrl: './videojuego-list.html',
  styleUrl: './videojuego-list.css'
})
/* export class VideojuegoList {
  juegos: Videojuego[] = [
    {nombre: 'GTA V', genero: 'Accion', favorito: true},
    {nombre: 'Fall guys', genero: 'Parkour', favorito: true},
    {nombre: 'Fortnite', genero: 'Disparos', favorito: false},
    {nombre: 'Cuphead', genero: 'Accion', favorito: false}
  ] 
} */

export class VideojuegoList implements OnInit {
  juegos: Videojuego[] = [];

  constructor(private videojuegos: Videojuegos) {}

  ngOnInit(): void {
    this.juegos = this.videojuegos.getVideojuegos();
  }
}
