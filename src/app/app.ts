import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

interface Personne {
  id: number;
  nom: string;
  prenom: string;
  sexe: string;
  age: number;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
//   protected readonly title = signal('directive');
// items: any;
items = [1,2,3,4]

}
