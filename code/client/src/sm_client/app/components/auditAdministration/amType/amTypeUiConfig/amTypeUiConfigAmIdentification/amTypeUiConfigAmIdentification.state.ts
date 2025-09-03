// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { AuditIdentificationComponent } from './../../../../auditProcess/auditIdentification/auditIdentification.component';

  name: "app.amtype.amtypeuiconfig.identification";
  url: "/identification";
  component: AuditIdentificationComponent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'identification',
//   loadComponent: () => import('./amtypeuiconfigamidentification.component').then(m => m.AuditIdentificationComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/identification']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('amTypeUiConfigAmIdentification')]);