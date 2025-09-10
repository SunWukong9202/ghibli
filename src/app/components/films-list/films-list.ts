import { Component, input, signal, SimpleChanges, WritableSignal } from '@angular/core';
import { Film } from '../../interfaces/film.interface';
import { FilmCard } from "../film-card/film-card";
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-films-list',
  imports: [FilmCard],
  templateUrl: './films-list.html',
  styleUrl: './films-list.css'
})
export class FilmsList {
  action = input<string>();
  films: WritableSignal<Film[]> = signal([]);
  
  constructor(private http: HttpClient){
    this.fetchFilms();
  }

  fetchFilms() {
    this.http.get<Film[]>("https://ghibliapi.vercel.app/films").subscribe(
      {
        next: (data : Film[])=>{
          console.log(data);
          this.films.set(data);
        },
        error: (error)=>{
          console.log("Error fetching films:", error);
        }
      }
    )
  }

  ngOnChanges(changes: SimpleChanges) {
    if(changes['action']) {
      this.performAction(changes['action'].currentValue);
    }
  }

  performAction(action: string) {
    switch(action) {
      case 'delete-all':
        this.films = signal([]);
        break;
      case 'reload': 
        this.fetchFilms()
        break;
      case 'order-asc': 
        this.films.update(
          films => films.sort((a, b) => a.title.localeCompare(b.title))
        )
        break;
      case 'invert':
        this.films.update(
          films => films.reverse()
        )
        break;

    }
  }

  deleteFilm(id: string) {
    console.log(`Eliminando película con ID: ${id}... desde el componente padre`);
    this.films.update(
      films => films.filter(film => film.id !== id)
    )
  }
}
