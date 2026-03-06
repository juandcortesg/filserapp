import { Component, OnDestroy, OnInit } from '@angular/core';
import { DragonballService } from './services/dragonball.service';
import { Character } from './interfaces/character.interface';
import { Subscription, map } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit, OnDestroy {
  mainCharacters: Character[] = [];
  allCharacters: Character[] = [];
  showAll = false;
  private subscription: Subscription = new Subscription();

  private mainNames = ['Goku', 'Vegeta', 'Piccolo', 'Freezer', 'Gohan', 'Krillin', 'Frieza', 'Trunks'];

  constructor(private dbService: DragonballService) {}

  ngOnInit(): void {
    this.loadMainCharacters();
  }

  private loadMainCharacters(): void {
    this.subscription.add(
      this.dbService.getCharacters(1, 30).pipe(
        map(chars => 
          chars
            .filter(c => this.mainNames.some(name => c.name.toLowerCase().includes(name.toLowerCase())))
            .map(c => ({
              ...c,
              ki: c.ki || 'Desconocido',
              maxKi: c.maxKi || 'Desconocido'
            }))
            .slice(0, 7)
        )
      ).subscribe({
        next: (data) => this.mainCharacters = data,
        error: (err) => console.error('Error cargando principales:', err)
      })
    );

    this.subscription.add(
      this.dbService.getCharacters(1, 100).subscribe({
        next: (data) => this.allCharacters = data,
        error: (err) => console.error('Error cargando todos:', err)
      })
    );
  }

  toggleAllCharacters(): void {
    this.showAll = !this.showAll;
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}