import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { mergeMap, map, catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { ItemService } from '../../services/item';
import { ItemActions } from './item.actions';
import { Item } from './item.model';

@Injectable()
export class ItemEffects {
  private actions$ = inject(Actions); 
  private itemService = inject(ItemService); 

  loadItems$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ItemActions.loadItems),
      mergeMap(() =>
        this.itemService.getItems().pipe(
          map(items => ItemActions.loadItemsSuccess({ items })),
          catchError(error => of(ItemActions.loadItemsFailure({ error })))
        )
      )
    )
  );

  addItem$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ItemActions.addItem),
      mergeMap(action =>
        this.itemService.addItem(action.item).pipe(
          map(item => ItemActions.addItemSuccess({ item })),
          catchError(error => of(ItemActions.addItemFailure({ error })))
        )
      )
    )
  );

  updateItem$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ItemActions.updateItem),
      mergeMap((action: { item: { id: number; changes: Partial<Item> } }) =>
        this.itemService.updateItem(action.item.id, action.item.changes).pipe(
          map(updatedItem => ItemActions.updateItemSuccess({ item: updatedItem })),
          catchError(error => of(ItemActions.updateItemFailure({ error })))
        )
      )
    )
  );

  deleteItem$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ItemActions.deleteItem),
      mergeMap((action: { id: number }) =>
        this.itemService.deleteItem(action.id).pipe(
          map(() => ItemActions.deleteItemSuccess({ id: action.id })),
          catchError(error => of(ItemActions.deleteItemFailure({ error })))
        )
      )
    )
  );
}