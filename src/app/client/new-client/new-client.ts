import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-new-client',
  imports: [FormsModule],
  templateUrl: './new-client.html',
  styleUrls: ['./new-client.css']
})
export class NewClient {

  @Output() close = new EventEmitter<void>();
  @Output() add = new EventEmitter<{name:string
    ,address:string;phone:string
  }>();
  entredName = "";
  entredAddress = "";
  entredPhone = '';


  onClose(){
  this.close.emit();
  }

  onSubmit(){
  this.add.emit({
  name:this.entredName,
  address:this.entredAddress,
  phone:this.entredPhone,
})
  }
}
