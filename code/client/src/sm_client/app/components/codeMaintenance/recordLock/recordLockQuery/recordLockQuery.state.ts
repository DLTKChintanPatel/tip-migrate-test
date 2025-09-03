// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { RecordLockQuery } from './recordLockQuery.component';

    name: 'app.codemaintenance.recordlock.recordlockquery',
    url: '/recordlockquery',
    component: RecordLockQuery
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'recordlockquery',
//   loadComponent: () => import('./recordlockquery.component').then(m => m.RecordLockQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/recordlockquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('recordLockQuery')]);