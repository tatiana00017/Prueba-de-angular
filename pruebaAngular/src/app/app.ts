import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { VideojuegoList } from './videojuego-list/videojuego-list';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, VideojuegoList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Mi lista de videojuegos 🎮');
}
