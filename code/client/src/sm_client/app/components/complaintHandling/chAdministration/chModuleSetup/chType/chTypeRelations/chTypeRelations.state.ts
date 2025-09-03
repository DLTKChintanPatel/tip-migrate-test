// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { ChTypeRelationsComponent } from "./chTypeRelations.component";

    name: 'app.chtype.chtyperelations',
    url: '/chtyperelations',
    component: ChTypeRelationsComponent,
    abstract: true
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'chtyperelations',
//   loadComponent: () => import('./chtyperelations.component').then(m => m.ChTypeRelationsComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/chtyperelations']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('chTypeRelations')]);