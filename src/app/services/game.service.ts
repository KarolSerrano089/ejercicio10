import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Game } from '../models/game';

export interface GameFilters {
  genre?: string;
  platform?: string;
  title?: string;
  minPrice?: string;
  maxPrice?: string;
}

@Injectable({ providedIn: 'root' })
export class GameService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/games';

  getGames(): Observable<Game[]> {
    return this.http.get<Game[]>(this.apiUrl);
  }

  getGame(id: number): Observable<Game> {
    return this.http.get<Game>(`${this.apiUrl}/${id}`);
  }

  // Apartado 16: GET /games?title_like=texto
  searchGames(text: string): Observable<Game[]> {
    const params = new HttpParams().set('title_like', text);
    return this.http.get<Game[]>(this.apiUrl, { params });
  }

  // Apartado 17: GET /games?q=texto
  searchGlobal(text: string): Observable<Game[]> {
    const params = new HttpParams().set('q', text);
    return this.http.get<Game[]>(this.apiUrl, { params });
  }

  // Apartado 20: GET /games?_page=2&_limit=5 (respuesta completa)
  getGamesPage(page: number, limit: number): Observable<HttpResponse<Game[]>> {
    const params = new HttpParams()
      .set('_page', page)
      .set('_limit', limit);

    return this.http.get<Game[]>(this.apiUrl, { params, observe: 'response' });
  }

  // Apartado 35: filtros + paginación (respuesta completa)
  getGamesFiltered(
    page: number,
    limit: number,
    filters: GameFilters
  ): Observable<HttpResponse<Game[]>> {
    let params = new HttpParams()
      .set('_page', page)
      .set('_limit', limit);

    if (filters.genre) {
      params = params.set('genre', filters.genre);
    }
    if (filters.platform) {
      params = params.set('platform', filters.platform);
    }
    if (filters.title) {
      params = params.set('title_like', filters.title);
    }
    if (filters.minPrice) {
      params = params.set('price_gte', filters.minPrice);
    }
    if (filters.maxPrice) {
      params = params.set('price_lte', filters.maxPrice);
    }

    return this.http.get<Game[]>(this.apiUrl, { params, observe: 'response' });
  }

  // Apartado 26: POST /games
  createGame(game: Game): Observable<Game> {
    return this.http.post<Game>(
      this.apiUrl,
      game
    );
  }

  // Apartado 32: PUT /games/:id
  updateGame(game: Game): Observable<Game> {
    return this.http.put<Game>(
      `${this.apiUrl}/${game.id}`,
      game
    );
  }
}
