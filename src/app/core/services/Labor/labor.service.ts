
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Labor } from '../../models/labor.model';


@Injectable({
  providedIn: 'root'
})
export class LaborService {
constructor(private http: HttpClient) {}
  private api = 'https://localhost:58165/api/Labor';

  getAll() { return this.http.get<Labor[]>(this.api); }
  getById(id: number) { return this.http.get<Labor>(`${this.api}/${id}`); }
  create(data: Labor) { return this.http.post(this.api, data); }
  update(id: number, data: Labor) { return this.http.put(`${this.api}/${id}`, data); }
  delete(id: number) { return this.http.delete(`${this.api}/${id}`); }
}
