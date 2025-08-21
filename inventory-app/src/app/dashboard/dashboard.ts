import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Item } from '../store/items/item.model';
import { ItemActions } from '../store/items/item.actions';
import { selectAll } from '../store/items/item.reducer';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class Dashboard implements OnInit {
  items$: Observable<Item[]>; 

  totalItems = 0;
  lowStockItems = 0;
  expiredItems = 0;
  outOfStockItems = 0;

  constructor(private store: Store) {
    this.items$ = this.store.select(selectAll);
  }

  ngOnInit(): void {
    // Dispatch action to load items from the API
    this.store.dispatch(ItemActions.loadItems());

    // Subscribe to store updates and calculate stats reactively
    this.items$.subscribe(items => {
      this.calculateStats(items);
    });
  }

  private calculateStats(items: Item[]) {
    this.totalItems = items.length;

    this.lowStockItems = items.filter(
      item => item.stockQuantity < item.minimumStock && item.stockQuantity > 0
    ).length;

    this.outOfStockItems = items.filter(
      item => item.stockQuantity === 0
    ).length;

   this.expiredItems = items.filter(item => {
    const lastUpdated = new Date(item.lastUpdated);
    const today = new Date();
    const twoMonthsAgo = new Date();
    twoMonthsAgo.setMonth(today.getMonth() - 2);
    return lastUpdated < twoMonthsAgo;
    }).length;
  }
}
