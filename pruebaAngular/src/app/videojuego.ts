import { Injectable } from '@angular/core';
import { Videojuego } from './models/videojuego.model';

@Injectable({
  providedIn: 'root'
})
export class Videojuegos {
  constructor (){

  }
  getVideojuegos():Videojuego[]{
    return[
      { nombre: 'GTA V', genero: 'Acción', favorito: true },
      { nombre: 'Zelda: Breath of the Wild', genero: 'Aventura', favorito: false },
      { nombre: 'Tekken 8', genero: 'Lucha', favorito: false }
    ]
  }
}
