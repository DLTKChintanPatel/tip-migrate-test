// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { DmSecondaryDocumentComponent } from './dmSecondaryDocument.component';

  name: "app.documentmanagement.dmprocess.dmevaluation.dmsecondarydocument",
  url: "/dmsecondarydocument",
  component: DmSecondaryDocumentComponent,
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'dmsecondarydocument',
//   loadComponent: () => import('./dmsecondarydocument.component').then(m => m.DmSecondaryDocumentComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/dmsecondarydocument'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('dmSecondaryDocument')])