// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { AuditResultComponent } from "./auditResult.component";

    name: 'app.auditprocess.auditresult',
    url: '/auditresult',
    component: AuditResultComponent;
    params: {
        "amIdentificationParams": null,
        "caParams":               null
    }
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'auditresult',
//   loadComponent: () => import('./auditresult.component').then(m => m.AuditResultComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/auditresult'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('auditResult')])