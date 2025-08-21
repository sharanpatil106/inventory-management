import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app.routes';

// NgRx imports
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';

// Your feature reducer & effects
import { itemsFeature } from './store/items/item.reducer';
import { ItemEffects } from './store/items/item.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(),

    // ✅ Register the reducer from feature
    provideStore({ [itemsFeature.name]: itemsFeature.reducer }),

    // ✅ Register effects
    provideEffects([ItemEffects]),

    // ✅ Enable Redux DevTools
    provideStoreDevtools({ maxAge: 25 })
  ]
};
