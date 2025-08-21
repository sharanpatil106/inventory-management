import { Component, OnInit, ViewChild, AfterViewInit, OnDestroy, Output, EventEmitter} from '@angular/core';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { Observable, Subscription } from 'rxjs';
import { Item } from '../store/items/item.model';
import { ItemActions } from '../store/items/item.actions';
import { selectAll } from '../store/items/item.reducer';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-table',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    MatDialogModule
  ],
  templateUrl: './product-table.html',
  styleUrls: ['./product-table.css']
})
export class ProductTable implements OnInit, AfterViewInit, OnDestroy {
  baseColumns: string[] = [
    'id',
    'image',
    'name',
    'price',
    'minimumStock',
    'stockQuantity',
    'category',
    'status',
    'sku',
    'storageLocation',
    'supplier',
    'lastUpdated'
  ];

  displayedColumns: string[] = [];

  dataSource = new MatTableDataSource<Item>([]);
  items$: Observable<Item[]>;
  private subscription!: Subscription;

  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  @Output() editItem = new EventEmitter<Item>();

  constructor(
    private store: Store,
    private dialog: MatDialog,
    private router: Router
  ) {
    this.items$ = this.store.select(selectAll);
  }

  ngOnInit() {
    this.setDisplayedColumns();

    this.store.dispatch(ItemActions.loadItems());
    this.subscription = this.items$.subscribe(items => {
      this.dataSource.data = items;
    });
  }

  ngAfterViewInit() {
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;
  }

  ngOnDestroy() {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value.trim().toLowerCase();
    this.dataSource.filter = filterValue;
  }

  deleteItem(id: number) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '500px',
      data: { message: 'Are you sure you want to delete this item?' }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.store.dispatch(ItemActions.deleteItem({ id }));
      }
    });
  }

  edit(item: Item) {
    this.editItem.emit(item);
  }

  isProductsPage(): boolean {
    return this.router.url === '/products';
  }

  private setDisplayedColumns() {
    if (this.isProductsPage()) {
      this.displayedColumns = [...this.baseColumns]; 
    } else {
      this.displayedColumns = [...this.baseColumns, 'actions']; 
    }
  }
}
