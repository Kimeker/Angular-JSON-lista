import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class CardServiceService {

  constructor(private http:HttpClient) { }

  getStock() {
    console.log('Get stock()');
    return this.http.get('CHP2_kim_eker_ändrad.json');
  }
}
