import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Prueba } from './prueba/prueba';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Prueba],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('bey-jamundi');

}
