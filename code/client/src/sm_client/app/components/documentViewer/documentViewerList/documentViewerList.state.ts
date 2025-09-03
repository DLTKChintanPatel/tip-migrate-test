// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {DocumentViewerList} from './documentViewerList.component';

  name: "app.documentviewer.documentviewerlist";
  url: "/documentviewerlist";
  component: DocumentViewerList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'documentviewerlist',
//   loadComponent: () => import('./documentviewerlist.component').then(m => m.DocumentViewerList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/documentviewerlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('documentViewerList')]);