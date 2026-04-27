import { Component, signal } from '@angular/core';
import { Navbar } from './navbar/navbar';
import { Formulaire } from './formulaire/formulaire';
import { Catalogue } from './catalogue/catalogue';  
import { Footer } from './footer/footer';   

@Component({
  selector: 'app-root',
  imports: [ Navbar, Formulaire, Catalogue, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular_learning');
}
