import { Component, Output, EventEmitter, signal } from '@angular/core';
import { Character } from '../../../interfaces/character.interface';

@Component({
  selector: 'app-character-add',
  standalone: true,
  templateUrl: './character-add.html',
})
export class CharacterAdd {
  name = signal('');
  power = signal(0);

  @Output() add = new EventEmitter<Character>();

  submit() {
    if (!this.name().trim() || this.power() <= 0) return;

    const newCharacter: Character = {
      id: Date.now(),
      name: this.name(),
      power: this.power(),
    };

    this.add.emit(newCharacter);

    this.name.set('');
    this.power.set(0);
  }
}