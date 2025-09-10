import { Component, Input, signal } from '@angular/core';
import { Header } from "./header/header";
import { Client } from "./client/client";
import {client} from "./clientData"
import { Demands } from "./demands/demands";

@Component({
  selector: 'app-root',
  imports: [Header, Client, Demands],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('dairyDistributor');
  
  clientsData =  client;
   @Input() idClient?:string;


  get userId(){
    return this.clientsData.find(clientData => clientData.id == this.idClient)
  }

  getSelectedClient(id:string){
    this.idClient = id;
    console.log(this.idClient)
  }


}
