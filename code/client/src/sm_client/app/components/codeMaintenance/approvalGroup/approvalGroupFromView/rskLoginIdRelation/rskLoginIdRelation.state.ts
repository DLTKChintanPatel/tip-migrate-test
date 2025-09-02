// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { RskLoginIdRelationComponent } from './rskLoginIdRelation.component';

  name: "app.approvalgroup.approvalgroupformview.rskloginidrelation",
  url: "/rskloginidrelation",
  component: RskLoginIdRelationComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'rskloginidrelation',
//   loadComponent: () => import('./rskloginidrelation.component').then(m => m.RskLoginIdRelationComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/rskloginidrelation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('rskLoginIdRelation')]);