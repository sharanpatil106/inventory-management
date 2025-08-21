import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from '../../header/header';
import { Dashboard } from '../../dashboard/dashboard';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AddItemForm } from '../../add-item-form/add-item-form'; 
import { HttpClientModule } from '@angular/common/http';
import { ProductTable } from '../../product-table/product-table';
import { MatDialogModule } from '@angular/material/dialog';
import { Item } from '../../store/items/item.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    RouterOutlet,
    Header,
    Dashboard,
    ReactiveFormsModule,
    CommonModule,
    AddItemForm,
    HttpClientModule,
    ProductTable,
    MatDialogModule
  ],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  showForm = false;
  itemToEdit: Item | null = null;  

  openForm(item?: Item) {
    this.itemToEdit = item ?? null; 
    this.showForm = true;
  }

  closeForm() {
    this.showForm = false;
    this.itemToEdit = null;
  }
}
