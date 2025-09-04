import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

const apiUrl = '/api'; //config proxy in angular.json
const httpOptions = {
    headers: new HttpHeaders({
        'Content-Type': 'application/json',
    }),
};
type API_Endpoint = '/temperature' | '/wind-rate';

@Injectable({ providedIn: 'root' })
export class HttpsService {
    private _http = inject(HttpClient);

    get<T>(url: API_Endpoint): Observable<T> {
        return this._http.get<T>(apiUrl + url, httpOptions);
    }

    post<T>(url: API_Endpoint, data: T) {
        return this._http.post(apiUrl + url, data, httpOptions);
    }
}
