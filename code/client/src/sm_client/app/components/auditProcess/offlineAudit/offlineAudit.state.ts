// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { OfflineAuditComponent } from "./offlineAudit.component";

    name: 'app.auditprocess.offlineaudit',
    url: '/offlineaudit',
    component: OfflineAuditComponent
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'offlineaudit',
//   loadComponent: () => import('./offlineaudit.component').then(m => m.OfflineAuditComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/offlineaudit'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('offlineAudit')])