// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { DmReleasedDocumentComponent } from './dmReleasedDocument.component';

  name: "app.documentmanagement.dmprocess.dmreleaseddocument",
  url: "/dmreleaseddocument",
  component: DmReleasedDocumentComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'dmreleaseddocument',
//   loadComponent: () => import('./dmreleaseddocument.component').then(m => m.DmReleasedDocumentComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/dmreleaseddocument'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('dmReleasedDocument')])