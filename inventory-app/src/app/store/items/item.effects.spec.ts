import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Observable, EMPTY } from 'rxjs';

import { ItemEffects } from './item.effects';

describe('ItemEffects', () => {
  let actions$: Observable<any> = EMPTY; 
  let effects: ItemEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ItemEffects,
        provideMockActions(() => actions$)
      ]
    });

    effects = TestBed.inject(ItemEffects);
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });
});
