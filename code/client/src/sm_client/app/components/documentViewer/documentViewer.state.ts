// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {DocumentViewer} from './documentViewer.component';

  name: "app.documentviewer";
  url: "/documentviewer";
  component: DocumentViewer,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'documentviewer',
//   loadComponent: () => import('./documentviewer.component').then(m => m.DocumentViewer),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/documentviewer']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('documentViewer')]);