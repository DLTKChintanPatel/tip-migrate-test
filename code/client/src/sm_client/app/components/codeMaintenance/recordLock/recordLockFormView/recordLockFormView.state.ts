// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { RecordLockFormView } from './recordLockFormView.component';

    name: 'app.codemaintenance.recordlock.recordlockformview',
    url: '/recordlockformview',
    component: RecordLockFormView
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'recordlockformview',
//   loadComponent: () => import('./recordlockformview.component').then(m => m.RecordLockFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/recordlockformview']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('recordLockFormView')]);