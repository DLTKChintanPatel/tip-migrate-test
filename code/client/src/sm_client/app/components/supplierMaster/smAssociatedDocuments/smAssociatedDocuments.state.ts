// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { SmAssociatedDocumentsComponent } from './smAssociatedDocuments.component';

  name: "app.suppliermaster.smassociateddocuments",
  url: "/smassociateddocuments",
  component: SmAssociatedDocumentsComponent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'smassociateddocuments',
//   loadComponent: () => import('./smassociateddocuments.component').then(m => m.SmAssociatedDocumentsComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/smassociateddocuments']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('smAssociatedDocuments')]);