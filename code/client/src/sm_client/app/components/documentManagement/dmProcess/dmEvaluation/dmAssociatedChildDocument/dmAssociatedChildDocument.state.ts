// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { DmAssociatedChildDocument } from './dmAssociatedChildDocument.component';

  name: "app.documentmanagement.dmprocess.dmevaluation.dmassociatedchilddocument",
  url: "/dmassociatedchilddocument",
  component: DmAssociatedChildDocument,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'dmassociatedchilddocument',
//   loadComponent: () => import('./dmassociatedchilddocument.component').then(m => m.DmAssociatedChildDocument),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/dmassociatedchilddocument'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('dmAssociatedChildDocument')])