import { Component } from '@angular/core';
import { HttpService } from '../services/http.service';


@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  usuarios: any[] = [];
  mostrarLista: boolean = true;

  constructor(private http: HttpService) {}

  reloadUsers(){
    this.http.loadUser().subscribe((res: any) => {
      this.usuarios = res.results;
      this.mostrarLista = true;
    }, (error: any) => {
      console.error(error);
      
    })
  }

  closeUsers(){
    this.mostrarLista = false;
  }

}
