import { Component, Input } from '@angular/core';
import { Demand } from './demand/demand';
import { productsData } from '../productsData';

@Component({
  selector: 'app-demands',
  imports: [Demand],
  templateUrl: './demands.html',
  styleUrl: './demands.css'
})
export class Demands {
@Input({required:true}) idClient!:string;
@Input() name!:string;
products = productsData;



get filtredDemande(){
 return  this.products.filter((product) => product.idClient == this.idClient)
}


delivred(id: string){
this.products = this.products.filter((product) => product.idDemande !== id);
}

}
