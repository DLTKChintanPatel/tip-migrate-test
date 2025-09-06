import { RecordToolUsage } from './recordToolUsage.component';

// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RecordToolUsage} from './recordToolUsage.component';

  name: "app.recordtoolusage",
  url: "/recordtoolusage",
  component: RecordToolUsage
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'recordtoolusage',
//   loadComponent: () => import('./recordToolUsage.component').then(m => m.RecordToolUsage),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/recordtoolusage'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('RecordToolUsage')])