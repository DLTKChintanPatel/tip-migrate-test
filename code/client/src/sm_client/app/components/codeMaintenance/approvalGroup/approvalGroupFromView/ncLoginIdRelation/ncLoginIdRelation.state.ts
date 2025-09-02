// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { NcLoginIdRelationComponent } from './ncLoginIdRelation.component';

  name: "app.approvalgroup.approvalgroupformview.ncloginidrelation",
  url: "/ncloginidrelation",
  component: NcLoginIdRelationComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'ncloginidrelation',
//   loadComponent: () => import('./ncloginidrelation.component').then(m => m.NcLoginIdRelationComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/ncloginidrelation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ncLoginIdRelation')]);