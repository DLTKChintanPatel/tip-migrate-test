// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { TcmWorkOrderRelationComponent } from './tcmWorkOrderRelation.component';

    name: 'app.tcmworkorderrelation',
    url: '/tcmworkorderrelation',
    component: TcmWorkOrderRelationComponent;
    abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'tcmworkorderrelation',
//   loadComponent: () => import('./tcmworkorderrelation.component').then(m => m.TcmWorkOrderRelationComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/tcmworkorderrelation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('tcmWorkOrderRelation')]);