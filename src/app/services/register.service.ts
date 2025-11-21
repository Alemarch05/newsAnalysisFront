import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Register } from '../interfaces/register';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class RegisterService {
  private apiUrl = environment.apiUrl + '/registros';

  constructor(private http : HttpClient) { }

  getRegisters(): Observable<Register[]> {
    return this.http.get<Register[]>(this.apiUrl);
  }

}
