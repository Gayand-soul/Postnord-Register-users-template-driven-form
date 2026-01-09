import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { AddUserTemplateForm } from './add-user-template-form/add-user-template-form';
import { RouterModule } from '@angular/router';




@Component({
  selector: 'app-root',
  standalone: true,
  imports:[
    AddUserTemplateForm
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})


export class App {
   readonly title = signal('formsApp');
}
