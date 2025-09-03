// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { DmParentDocumentComponent } from "./dmParentDocument.component";

  name: "app.documentmanagement.dmprocess.dmevaluation.dmparentdocument",
  url: "/dmparentdocument",
  component: DmParentDocumentComponent;
  params: {
    "dmsn":          null,
    "ncsn":          null,
    "goToApprovals": false
  }
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'dmparentdocument',
//   loadComponent: () => import('./dmparentdocument.component').then(m => m.DmParentDocumentComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/dmparentdocument'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('dmParentDocument')])