// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { AuditProcessComponent } from "./auditProcess.component";

    name: 'app.auditprocess';
    url: '/auditprocess';
    component: AuditProcessComponent,
    abstract: true
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'auditprocess',
//   loadComponent: () => import('./auditprocess.component').then(m => m.AuditProcessComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/auditprocess'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('auditProcess')])