// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { TmLoginIdRelationComponent } from './tmLoginIdRelation.component';

  name: "app.approvalgroup.approvalgroupformview.tmloginidrelation",
  url: "/tmloginidrelation",
  component: TmLoginIdRelationComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'tmloginidrelation',
//   loadComponent: () => import('./tmloginidrelation.component').then(m => m.TmLoginIdRelationComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/tmloginidrelation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('tmLoginIdRelation')]);