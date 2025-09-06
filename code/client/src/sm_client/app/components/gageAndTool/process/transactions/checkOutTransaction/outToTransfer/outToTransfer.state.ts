import { OutToTransferComponent } from './outToTransfer.component';

// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { OutToTransferComponent } from "./outToTransfer.component";

    name: 'app.gtcheckouttransaction.outtotransfer',
    url: '/outtotransfer',
    component: OutToTransferComponent
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'outtotransfer',
//   loadComponent: () => import('./outToTransfer.component').then(m => m.OutToTransferComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/outtotransfer'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('outToTransfer')])