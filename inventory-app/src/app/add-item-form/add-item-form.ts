import { Component, EventEmitter, Output, Input, OnChanges, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { ItemActions } from '../store/items/item.actions';
import { Item } from '../store/items/item.model';
import { Update } from '@ngrx/entity';

@Component({
  selector: 'app-add-item-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './add-item-form.html',
  styleUrls: ['./add-item-form.css']
})
export class AddItemForm implements OnChanges {
  @Input() itemToEdit: Item | null = null;   
  @Output() formClosed = new EventEmitter<void>();

  itemForm: FormGroup;

  constructor(private fb: FormBuilder, private store: Store) {
    this.itemForm = this.fb.group({
      id: [null],
      name: ['', Validators.required],
      sku: ['', Validators.required],
      category: ['', Validators.required],
      description: [''],
      price: ['', [Validators.required, Validators.min(0)]],
      stockQuantity: ['', [Validators.required, Validators.min(0)]],
      minimumStock: [''],
      status: ['', Validators.required],
      supplier: [''],
      storageLocation: [''],
      lastUpdated: [''],
      imageUrl: ['']
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['itemToEdit']) {
      if (this.itemToEdit) {
        this.itemForm.patchValue(this.itemToEdit);   
      } else {
        this.itemForm.reset();                      
      }
    }
  }

  onSubmit() {
  if (this.itemForm.valid) {
    const formValue = this.itemForm.value;

    if (this.itemToEdit) {
      const update: Update<Item> = {
        id: this.itemToEdit.id,
        changes: formValue
      };
      this.store.dispatch(ItemActions.updateItem({ item: update }));
    } else {
      const { id, ...newItemData } = formValue;
      this.store.dispatch(ItemActions.addItem({ item: newItemData }));
    }
    this.itemForm.reset();
    this.itemToEdit = null;
    this.formClosed.emit();
  }
}

  onCancel() {
    this.itemForm.reset();      
    this.itemToEdit = null;
    this.formClosed.emit();    
  }
}
