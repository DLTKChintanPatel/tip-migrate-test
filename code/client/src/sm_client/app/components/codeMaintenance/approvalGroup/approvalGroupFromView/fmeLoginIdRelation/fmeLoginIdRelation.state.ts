// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { FmeLoginIdRelationComponent } from './fmeLoginIdRelation.component';

  name: "app.approvalgroup.approvalgroupformview.fmeloginidrelation",
  url: "/fmeloginidrelation",
  component: FmeLoginIdRelationComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'fmeloginidrelation',
//   loadComponent: () => import('./fmeloginidrelation.component').then(m => m.FmeLoginIdRelationComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/fmeloginidrelation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('fmeLoginIdRelation')]);