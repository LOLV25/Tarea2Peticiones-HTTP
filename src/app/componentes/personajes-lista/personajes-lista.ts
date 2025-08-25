import { CommonModule } from '@angular/common';
import { Component, OnInit, } from '@angular/core';
import { DragonballService } from '../../servicio/dragonball-service';


@Component({
  selector: 'app-personajes-lista',
  imports: [CommonModule],
  templateUrl: './personajes-lista.html',
  styleUrl: './personajes-lista.css'
})

export class PersonajesLista implements OnInit {
  personajes: Character[] = [];

  constructor(private dragonballService: DragonballService) { }

  ngOnInit(): void {
    this.dragonballService.getCharacters().subscribe(data => {
      this.personajes = data;
    });
  }
}

