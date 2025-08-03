
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Supplier } from '../../models/supplier.model';


@Injectable({
  providedIn: 'root'
})
export class SupplierService {
private apiUrl = 'https://localhost:58165/api/Supplier';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Supplier[]> {
    return this.http.get<Supplier[]>(this.apiUrl);
  }

  create(model: Supplier): Observable<any> {
    return this.http.post(this.apiUrl, model);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}