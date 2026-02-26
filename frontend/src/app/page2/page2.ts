import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PokemonService } from '../services/pokemon.service';
import { Pokemon } from '../interface/pokemon';
import { Subject, switchMap, distinctUntilChanged } from 'rxjs';

@Component({
  selector: 'app-page2',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './page2.html'
})
export class Page2 implements OnInit {

  pokemonName: string = 'ditto';  
  pokemon?: Pokemon;

  private searchSubject = new Subject<string>();

  constructor(private pokemonService: PokemonService) {

    this.searchSubject.pipe(
      distinctUntilChanged(),
      switchMap(name => this.pokemonService.getPokemon(name))
    ).subscribe(data => {
      this.pokemon = data;
    });
  }

  ngOnInit(): void {
    this.searchSubject.next(this.pokemonName);
  }

  buscarPokemon() {
    if (!this.pokemonName.trim()) return;
    this.searchSubject.next(this.pokemonName.toLowerCase());
  }
}