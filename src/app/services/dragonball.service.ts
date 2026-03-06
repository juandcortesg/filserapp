import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { ApiResponse, Character } from '../interfaces/character.interface';

@Injectable({
  providedIn: 'root'
})
export class DragonballService {
  private apiUrl = 'https://dragonball-api.com/api';

  constructor(private http: HttpClient) {}

  getCharacters(page: number = 1, limit: number = 20): Observable<Character[]> {
    return this.http.get<ApiResponse>(`${this.apiUrl}/characters?page=${page}&limit=${limit}`).pipe(
      map(response => response.items)
    );
  }

  getCharacterById(id: number): Observable<Character> {
    return this.http.get<Character>(`${this.apiUrl}/characters/${id}`);
  }
}