import { Injectable, signal, effect } from '@angular/core';
import { Character } from '../interfaces/character.interface';

const STORAGE_KEY = 'dragonball-characters';

@Injectable({
  providedIn: 'root',
})
export class DragonBallService {

  // Estado inicial desde localStorage
  private characters = signal<Character[]>(this.loadFromLocalStorage());

  // Exponer solo lectura
  charactersReadonly = this.characters.asReadonly();

  // Persistencia automática (SIN constructor)
  private saveEffect = effect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(this.characters())
    );
  });

  // Agregar personaje
  addCharacter = (character: Character) => {
    const newCharacter: Character = {
      ...character,
      id: this.characters().length + 1,
    };

    this.characters.update(list => [...list, newCharacter]);
  };

  // Inicialización segura
  private loadFromLocalStorage(): Character[] {
    try {
      const data = localStorage.getItem(STORAGE_KEY);

      return data
        ? JSON.parse(data)
        : [
            { id: 1, name: 'Goku', power: 9001 },
            { id: 2, name: 'Vegeta', power: 8000 },
          ];
    } catch {
      return [];
    }
  }
}