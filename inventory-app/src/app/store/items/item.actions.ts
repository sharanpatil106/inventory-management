import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Update } from '@ngrx/entity';
import { Item } from './item.model';


type NumericUpdate<T> = Update<T> & { id: number };

export const ItemActions = createActionGroup({
  source: 'Item/API',
  events: {
    'Load Items': emptyProps(),
    'Load Items Success': props<{ items: Item[] }>(),
    'Load Items Failure': props<{ error: any }>(),

    'Add Item': props<{ item: Item }>(),
    'Add Item Success': props<{ item: Item }>(),
    'Add Item Failure': props<{ error: any }>(),

    'Update Item': props<{ item: NumericUpdate<Item> }>(),
    'Update Item Success': props<{ item: Item }>(),
    'Update Item Failure': props<{ error: any }>(),

    'Delete Item': props<{ id: number }>(),
    'Delete Item Success': props<{ id: number }>(),
    'Delete Item Failure': props<{ error: any }>(),
  }
});
