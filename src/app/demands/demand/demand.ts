import { Component,EventEmitter,Input, Output } from '@angular/core';
import { DatePipe } from '@angular/common';
@Component({
  selector: 'app-demand',
  imports: [DatePipe],
  templateUrl: './demand.html',
  styleUrl: './demand.css'
})
export class Demand {

@Input({required:true}) idDemande!:string;
@Input() product!:string;
@Input() time!:string;
@Output() deliver = new EventEmitter<string>();

delivred(){
this.deliver.emit(this.idDemande);
}
}
