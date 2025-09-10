import { Component } from '@angular/core';
import { FilmsList } from "../../components/films-list/films-list";
import { Actions } from '../../components/actions/actions';

@Component({
  selector: 'app-home-page',
  imports: [FilmsList, Actions],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css'
})
export class HomePage {
  action = '';

  forwardAction(effect: string) {
    this.action = effect
  }
}
