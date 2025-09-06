import { OutToSupplierComponent } from './outToSupplier.component';

// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { OutToSupplierComponent } from "./outToSupplier.component";

    name: 'app.gtcheckouttransaction.outtosupplier',
    url: '/outtosupplier',
    component: OutToSupplierComponent
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'outtosupplier',
//   loadComponent: () => import('./outToSupplier.component').then(m => m.OutToSupplierComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/outtosupplier'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('outToSupplier')])