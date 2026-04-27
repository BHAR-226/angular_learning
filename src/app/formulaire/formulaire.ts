import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-formulaire',
  imports: [FormsModule, CommonModule],
  templateUrl: './formulaire.html',
  styleUrl: './formulaire.css',
})
export class Formulaire {
  sent : boolean =false;
  nom : string ="";
  message: string = "";
  email: string = "";
  envoie (){
    if (this.nom && this.email ) {  // ← vérifie que tout est rempli
      this.sent = true;
      if (this.message ) {
        alert(`Merci pour votre avis mr ${this.nom}`);
        }
  }  
  }
}

