import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NewClient } from "./new-client/new-client";

@Component({
  selector: 'app-client',
  imports: [],
  templateUrl: './client.html',
  styleUrl: './client.css'
})
export class Client {
@Input() id!:string;
@Input() name!:string;
@Input() address!:string;
@Input() phone!:string;
@Output() select = new EventEmitter();

selectedClient(){
return this.select.emit(this.id);
}
}
