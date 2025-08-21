import { Component , Output , EventEmitter} from '@angular/core';
import { Router ,  RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,  
  imports: [CommonModule , RouterLink , RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  constructor(private router: Router) {}

   @Output() addProductClicked = new EventEmitter<void>();

   isHomeRoute(): boolean {
    return this.router.url === '/';
  }

   onAddProduct() {
    this.addProductClicked.emit();
  }
}
