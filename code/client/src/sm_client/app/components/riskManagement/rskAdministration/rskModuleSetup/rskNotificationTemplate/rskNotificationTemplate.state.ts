// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { RskNotificationTemplateComponent } from "./rskNotificationTemplate.component";

    name: "app.rskNotificationTemplate",
    url: "/rskNotificationTemplate",
    component: RskNotificationTemplateComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'rskNotificationTemplate',
//   loadComponent: () => import('./rsknotificationtemplate.component').then(m => m.RskNotificationTemplateComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/rskNotificationTemplate']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('rskNotificationTemplate')]);