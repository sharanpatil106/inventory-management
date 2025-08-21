import { createFeature, createReducer, on } from '@ngrx/store';
import { EntityState, EntityAdapter, createEntityAdapter, Update } from '@ngrx/entity';
import { Item } from './item.model';
import { ItemActions } from './item.actions';

export const itemsFeatureKey = 'items';

export interface State extends EntityState<Item> {}

export const adapter: EntityAdapter<Item> = createEntityAdapter<Item>();

export const initialState: State = adapter.getInitialState({});

export const reducer = createReducer(
  initialState,

  on(ItemActions.loadItemsSuccess, (state, { items }) =>
    adapter.setAll(items, state)
  ),

  on(ItemActions.addItemSuccess, (state, { item }) =>
    adapter.addOne(item, state)
  ),

  on(ItemActions.updateItemSuccess, (state, { item }) =>
    adapter.updateOne({ id: item.id, changes: item }, state)
  ),

  on(ItemActions.deleteItemSuccess, (state, { id }) =>
    adapter.removeOne(id, state)
  ),
);

export const itemsFeature = createFeature({
  name: itemsFeatureKey,
  reducer,
  extraSelectors: ({ selectItemsState }) => ({
    ...adapter.getSelectors(selectItemsState)
  }),
});

export const {
  selectIds,
  selectEntities,
  selectAll,
  selectTotal,
} = itemsFeature;

export const itemReducer = reducer;
