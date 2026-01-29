import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Apiservice {

  baseurl:string='https://randomuser.me/api/'
  constructor(private http:HttpClient){}
  getRandomAPI(){
    return this.http.get(this.baseurl)
  }
  
}