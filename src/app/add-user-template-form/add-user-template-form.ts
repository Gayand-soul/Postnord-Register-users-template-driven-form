import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';


interface User{
  firstName: string;
  lastName: string;
  email: string;
  role: string;
}

@Component({
  selector: 'app-add-user-template-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-user-template-form.html',
  styleUrl: './add-user-template-form.css',
})


export class AddUserTemplateForm {

  //Dropdown list
  roles: string[] = ['Admin','Editor', 'Viewer']

  //initialmodel values
  model: User = {
    firstName: "",
    lastName: "",
    email:"",
    role: 'Viewer'
  };

  onSubmit(form: NgForm){

    if(form.valid){

      //Logga formvärden till konsolen
      console.log('Form submitted:', form.value);

      //Här kan jag tex kalla en service för att spara användaren
    //För demo: reset form
    form.resetForm({role:'Viewer'});
    } else{
       console.log('Formm is invalid. Current value: ', form.value);

       //sätt alla fält 'touched' så att valideringsfel syns.
       Object.values(form.controls).forEach(control => control.markAsTouched());
    }
  }
  
}