// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { AuditIdentificationComponent } from "./auditIdentification.component";

    name: 'app.auditprocess.auditidentification';
    url: '/auditidentification';
    component: AuditIdentificationComponent,
    params: {
        "auditDTO":             null,
        "amsn":                 null,
        "stateToReturn":        null
      }
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'auditidentification',
//   loadComponent: () => import('./auditidentification.component').then(m => m.AuditIdentificationComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/auditidentification'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('auditIdentification')])