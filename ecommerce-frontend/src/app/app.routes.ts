import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/products', pathMatch: 'full' },
  {
    path: 'products',
    loadComponent: () => import('./pages/products/products.component').then(m => m.ProductsComponent)
  },
  {
    path: 'orders',
    loadComponent: () => import('./pages/orders/orders.component').then(m => m.OrdersComponent)
  },
  {
    path: 'invoice',
    loadComponent: () => import('./pages/invoice/invoice.component').then(m => m.InvoiceComponent)
  },
  {
    path: 'graphql',
    loadComponent: () => import('./pages/graphql-explorer/graphql-explorer.component').then(m => m.GraphqlExplorerComponent)
  },
  {
    path: 'recommendations',
    loadComponent: () => import('./pages/recommendations/recommendations.component').then(m => m.RecommendationsComponent)
  }
];
