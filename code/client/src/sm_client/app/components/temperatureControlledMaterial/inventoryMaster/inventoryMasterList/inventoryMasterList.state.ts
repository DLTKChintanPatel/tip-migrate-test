// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { InventoryMasterListComponent } from "./inventoryMasterList.component";

    name: 'app.inventorymaster.inventorymasterlist';
    url: '/inventorymasterlist';
    component: InventoryMasterListComponent
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'inventorymasterlist',
//   loadComponent: () => import('./inventorymasterlist.component').then(m => m.InventoryMasterListComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/inventorymasterlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('inventoryMasterList')]);