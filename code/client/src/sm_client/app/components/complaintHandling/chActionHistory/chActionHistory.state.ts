// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { ChActionHistoryComponent } from "./chActionHistory.component";

    name: 'app.complainthandling.chactionhistory';
    url: '/chactionhistory';
    component: ChActionHistoryComponent
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'chactionhistory',
//   loadComponent: () => import('./chactionhistory.component').then(m => m.ChActionHistoryComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/chactionhistory']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('chActionHistory')]);