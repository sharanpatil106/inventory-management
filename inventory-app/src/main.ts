import { bootstrapApplication } from '@angular/platform-browser';
import { importProvidersFrom } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { provideRouter } from '@angular/router'; // ← Add this
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { App } from './app/app';
import { itemReducer, itemsFeatureKey } from './app/store/items/item.reducer';
import { ItemEffects } from './app/store/items/item.effects';
import { Home } from './app/pages/home/home';
import { Products } from './app/pages/products/products';
import { About } from './app/pages/about/about';
import { Routes } from '@angular/router';

// Define your routes (adjust as needed)
const routes: Routes = [
  { path: '', component: Home },          // Home page
  { path: 'products', component: Products },  // Products page
  { path: 'about', component: About },    // About page
  { path: '**', redirectTo: '' }          // Catch-all: redirect to Home
];

bootstrapApplication(App, {
  providers: [
    importProvidersFrom(HttpClientModule),
    provideRouter(routes), // ← Add router provider
    provideStore({ [itemsFeatureKey]: itemReducer }),
    provideEffects([ItemEffects]),
  ],
}).catch(err => console.error(err));