// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { SmPartCertificationComponent } from './smPartCertification.component';

  name: "app.suppliermaster.smpartcertification";
  url: "/smpartcertification";
  component: SmPartCertificationComponent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'smpartcertification',
//   loadComponent: () => import('./smpartcertification.component').then(m => m.SmPartCertificationComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/smpartcertification']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('smPartCertification')]);