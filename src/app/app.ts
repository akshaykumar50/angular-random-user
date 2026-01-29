import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Apiservice } from './services/apiservice';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('random-data');

  users:any=[]
  constructor(private api:Apiservice){}
  btnclick(){
    this.api.getRandomAPI().subscribe({
      next:(res:any)=>{
        console.log(res);
        this.users = res.results

        
      },
      error:(err:any)=>{
        console.log("Error fetching "+err);
        
      }
    })
  }
}