import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Deposit } from '../../models/deposit.model';


@Injectable({
  providedIn: 'root'
})
export class DepositService {
 private api = 'https://localhost:58165/api/Deposit';
  constructor(private http: HttpClient) {}

  getAll() { return this.http.get(this.api); }
  add(deposit: Deposit) { return this.http.post(this.api, deposit); }
}