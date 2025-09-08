import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

/**
 * Temperature Controlled Material Router configuration
 * 
 * Converted from UI-Router states:
 * - app.inventorymaster (inventory master container)
 * - app.inventorymaster.inventorymasterlist (inventory master list)
 * 
 * Migration Status: Phase 1 - Complete
 */
@NgModule({
  imports: [RouterModule.forChild([
    {
      path: '',
      loadComponent: () => import('./temperatureControlledMaterial.component').then(m => m.TemperatureControlledMaterialComponent),
      children: [
        {
          path: '',
          redirectTo: 'inventory-master',
          pathMatch: 'full'
        },
        {
          path: 'inventory-master',
          loadComponent: () => import('./inventoryMaster/inventoryMaster.component').then(m => m.InventoryMasterComponent),
          children: [
            {
              path: '',
              redirectTo: 'inventory-master-list',
              pathMatch: 'full'
            },
            {
              path: 'inventory-master-list',
              loadComponent: () => import('./inventoryMaster/inventoryMasterList/inventoryMasterList.component').then(m => m.InventoryMasterListComponent),
              data: { 
                title: 'Inventory Master List',
                breadcrumb: 'Inventory Master List'
              }
            }
          ]
        }
      ],
    }
  ])],
  exports: [RouterModule],
})
export class TemperatureControlledMaterialRoutingModule {
  
  constructor() {
    // console.log('TemperatureControlledMaterial Angular Router configured - 3 routes migrated from UI-Router');
  }
}