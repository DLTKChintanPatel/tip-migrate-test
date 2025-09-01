// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {Header} from './header.component';

    name: "app.suppliermanagement.suppliercommadmin.header",
    url: "/header",
    component: Header
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'header',
//   loadComponent: () => import('./header.component').then(m => m.Header),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/header'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('header')])