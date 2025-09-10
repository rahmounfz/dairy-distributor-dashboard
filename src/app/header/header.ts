import { Component, input } from '@angular/core';
import { NewClient } from "../client/new-client/new-client";
import { client } from '../clientData';
@Component({
  selector: 'app-header',
  imports: [NewClient],
  templateUrl: './header.html',
  styleUrls: ['./header.css']
})
export class Header {

clientsData  = client;
idAddingClient = false;


onStartAddClient(){
  this.idAddingClient = true;
}

onCancelAddClient(){
    this.idAddingClient = false;
    console.log("cancel clicked");
}

onAddClient(clientData:{name:string
    ,address:string;phone:string
  }){
this.clientsData.push({
  id: new Date().getTime().toString(),
  name:clientData.name,
  address:clientData.address,
  phone:clientData.phone
})
this.idAddingClient = false;
}

}
