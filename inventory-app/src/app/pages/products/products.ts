import { Component } from '@angular/core';
import { Header } from '../../header/header';
import { ProductTable } from '../../product-table/product-table';

@Component({
  selector: 'app-products',
  imports: [Header , ProductTable],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products {

}
