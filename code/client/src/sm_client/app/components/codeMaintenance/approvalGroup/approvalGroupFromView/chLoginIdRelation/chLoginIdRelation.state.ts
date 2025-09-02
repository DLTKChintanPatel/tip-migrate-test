// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { ChLoginIdRelationComponent } from './chLoginIdRelation.component';

  name: "app.approvalgroup.approvalgroupformview.chloginidrelation",
  url: "/chloginidrelation",
  component: ChLoginIdRelationComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'chloginidrelation',
//   loadComponent: () => import('./chloginidrelation.component').then(m => m.ChLoginIdRelationComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/chloginidrelation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('chLoginIdRelation')]);