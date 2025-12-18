import { Routes } from '@angular/router';

export const ConsumableItemRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./consumableItem.component').then(m => m.ConsumableItem),
    children: [
      {
        path: '',
        redirectTo: 'consumableitemquery',
        pathMatch: 'full'
      },

      // Consumable Item Query
      {
        path: 'consumableitemquery',
        loadComponent: () => import('./consumableItemQuery/consumableItemQuery.component').then(m => m.ConsumableItemQuery)
      },

      // Consumable Item List
      {
        path: 'consumableitemlist',
        loadComponent: () => import('./consumableItemList/consumableItemList.component').then(m => m.ConsumableItemList)
      },

      // Consumable Item Form View
      {
        path: 'consumableitemformview',
        loadComponent: () => import('./consumableItemFormView/consumableItemFormView.component').then(m => m.ConsumableItemFormView)
      }
    ]
  }
];
