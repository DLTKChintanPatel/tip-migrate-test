import { IssuedToUpdate } from './issuedToUpdate.component';

// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {IssuedToUpdate} from './issuedToUpdate.component';

export const IssuedToUpdateState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
  name: "app.issuedtoupdate",
  url: "/issuedtoupdate",
  component: IssuedToUpdate
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'issuedtoupdate',
//   loadComponent: () => import('./issuedToUpdate.component').then(m => m.IssuedToUpdate),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/issuedtoupdate'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('IssuedToUpdate')])