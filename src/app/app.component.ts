import { Component, inject, OnInit } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Game } from './models/game';
import { GameService } from './services/game.service';

@Component({
  selector: 'app-root',
  imports: [FormsModule, JsonPipe],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'projecto-games';

  private gameService = inject(GameService);

  games: Game[] = [];
  foundGame: Game | null = null;
  searchError = '';

  // Apartado 7: modelo del formulario
  game: Game = {
    title: '',
    genre: '',
    platform: '',
    price: 0,
    stock: 0
  };

  // Filtros
  selectedGenre = '';
  selectedPlatform = '';
  titleText = '';
  minPrice = '';
  maxPrice = '';

  // Paginación
  currentPage = 1;
  pageSize = 5;
  totalItems = 0;
  totalPages = 0;

  ngOnInit(): void {
    this.loadGames();
  }

  loadGames(): void {
    this.gameService
      .getGamesFiltered(this.currentPage, this.pageSize, {
        genre: this.selectedGenre,
        platform: this.selectedPlatform,
        title: this.titleText,
        minPrice: this.minPrice,
        maxPrice: this.maxPrice
      })
      .subscribe(response => {
        this.games = response.body ?? [];
        this.totalItems = Number(response.headers.get('X-Total-Count') ?? 0);
        this.totalPages = Math.ceil(this.totalItems / this.pageSize);
      });
  }

  // Cada cambio de filtro vuelve a la página 1
  onGenreChange(genre: string): void {
    this.selectedGenre = genre;
    this.currentPage = 1;
    this.loadGames();
  }

  onPlatformChange(platform: string): void {
    this.selectedPlatform = platform;
    this.currentPage = 1;
    this.loadGames();
  }

  onSearchTitle(text: string): void {
    this.titleText = text;
    this.currentPage = 1;
    this.loadGames();
  }

  onFilterPrice(min: string, max: string): void {
    this.minPrice = min;
    this.maxPrice = max;
    this.currentPage = 1;
    this.loadGames();
  }

  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.loadGames();
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.loadGames();
    }
  }

  searchById(idText: string): void {
    this.foundGame = null;
    this.searchError = '';

    if (!idText) {
      this.searchError = 'Introduce un ID';
      return;
    }

    this.gameService.getGame(Number(idText)).subscribe({
      next: game => {
        this.foundGame = game;
      },
      error: () => {
        this.searchError = `No existe ningún videojuego con ID ${idText}`;
      }
    });
  }

  // Apartados 23, 27, 31 y 33: ngSubmit -> saveGame -> GameService -> POST o PUT
  saveGame(gameForm: NgForm): void {
    if (gameForm.invalid) {
      return;
    }

    const request = this.game.id
      ? this.gameService.updateGame(this.game)   // con id: EDICIÓN -> PUT
      : this.gameService.createGame(this.game);  // sin id: ALTA -> POST

    request.subscribe(() => {
      this.loadGames();          // 1. actualizar el listado
      this.resetGameForm(gameForm); // 2 y 3. limpiar y restaurar el estado
    });
  }

  // Apartado 29: cargar un videojuego en el formulario
  editGame(game: Game): void {
    this.game = { ...game };
  }

  // Apartado 35: cancelar la edición
  cancelEdit(gameForm: NgForm): void {
    this.resetGameForm(gameForm);
  }

  // Apartado 28: resetForm() devuelve valores iniciales, pristine y untouched
  private resetGameForm(gameForm: NgForm): void {
    const initial: Game = { title: '', genre: '', platform: '', price: 0, stock: 0 };
    this.game = { ...initial };
    gameForm.resetForm({ ...initial });
  }
}
