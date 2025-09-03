// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router, state:
/*
import { DocumentViewerQuery } from "../../../documentViewer/documentViewerQuery/documentViewerQuery.component";

  name: "app.unauthorizeddocumentviewer.unauthorizeddocumentviewerquery",
  url: "/unauthorizeddocumentviewerquery",
  component: DocumentViewerQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//  , path: 'unauthorizeddocumentviewerquery',
//   loadComponent: () => import('./unauthorizeddocumentviewerquery.component').then(m => m.DocumentViewerQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage: // this.router.navigate(['/unauthorizeddocumentviewerquery']);
// 
// Legacy compatibility via, NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('unauthorizedDocumentViewerQuery')]);