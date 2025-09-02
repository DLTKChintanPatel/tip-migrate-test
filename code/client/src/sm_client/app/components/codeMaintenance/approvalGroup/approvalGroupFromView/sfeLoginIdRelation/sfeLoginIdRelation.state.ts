// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { SfeLoginIdRelationComponent } from './sfeLoginIdRelation.component';

  name: "app.approvalgroup.approvalgroupformview.sfeloginidrelation",
  url: "/sfeloginidrelation",
  component: SfeLoginIdRelationComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'sfeloginidrelation',
//   loadComponent: () => import('./sfeloginidrelation.component').then(m => m.SfeLoginIdRelationComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/sfeloginidrelation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('sfeLoginIdRelation')]);