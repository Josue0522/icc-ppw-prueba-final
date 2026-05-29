import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable, catchError, tap, throwError } from 'rxjs';
import {
  Options,
  PaisesCharacter,
  PaisesResponse,
} from '../models/paises.interface';

@Injectable({providedIn:'root'})
export class PaisesService{

    private http = inject(HttpClient);

    private readonly baseUrl = 'https://restcountries.com/v3.1/all?fields=name,capital,flags'

    getPaisesOptions(options: Options = {}): Observable<PaisesResponse>{
        const {page = 1, limit = 10} = options;
        return this.http.get<PaisesResponse>(
            '${this.baseUrl}/all?fields=${page}&limit=${limit}'
        )
        .pipe(
            catchError(() =>
            throwError(() => new Error('No se pudieron cargar los personajes'))
        )
        );

    }

    getCharacters(page: number = 1): Observable<PaisesResponse> {
    return this.http
      .get<PaisesResponse>(`${this.baseUrl}/all?fields=${page}`)
      .pipe(
        // tap permite inspeccionar/loggear la respuesta sin modificarla.
        tap((response) => {
          console.log('Paises API response:', response);
        }),
        
        catchError(err =>
          throwError(() => new Error('No se pudieron cargar los personajes'))
        )
      );
  }

}