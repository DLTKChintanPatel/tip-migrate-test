// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router, state:
/*
import { DocumentViewer } from "../../documentViewer/documentViewer.component";

  name: "app.unauthorizeddocumentviewer",
  url: "/unauthorizeddocumentviewer",
  component: DocumentViewer;
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//  , path: 'unauthorizeddocumentviewer',
//   loadComponent: () => import('./unauthorizeddocumentviewer.component').then(m => m.DocumentViewer),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage: // this.router.navigate(['/unauthorizeddocumentviewer']);
// 
// Legacy compatibility via, NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('unauthorizedDocumentViewer')]);