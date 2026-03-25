import { Component, inject } from '@angular/core';
import { CharacterList } from '../../components/shared/character-list/character-list.component';
import { CharacterAdd } from '../../components/shared/character-add/character-add';
import { DragonBallService } from '../../services/dragonball.service';

@Component({
  selector: 'app-dragonball-super-page',
  standalone: true,
  imports: [CharacterList, CharacterAdd],
  templateUrl: './dragonball-super-page.component.html',
})
export class DragonBallSuperComponent {

  dragonBallService = inject(DragonBallService);

}