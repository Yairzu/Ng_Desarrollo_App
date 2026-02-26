import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Pokemon } from '../interface/pokemon';

@Injectable({
    providedIn: 'root'
})
export class PokemonService {

    constructor(private http: HttpClient) { }

    getPokemon(name: string = ''): Observable<Pokemon> {
        const url = `https://pokeapi.co/api/v2/pokemon/${name}`;
        return this.http.get < Pokemon > (url);
    }

    getPokemonByUrl(url: string): Observable<Pokemon> {
        return this.http.get < Pokemon > (url);
    }
}