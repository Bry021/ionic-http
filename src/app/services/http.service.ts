import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class HttpService {
  constructor(public http: HttpClient) {}

  loadUser(){
    return this.http.get('https://randomuser.me/api/?results=21');
  }
}
