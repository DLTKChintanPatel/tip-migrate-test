// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { PassOrFailCodeRelationComponent } from './passOrFailCodeRelation.component';

  name: "app.amtype.amtyperelations.passorfailcoderelation",
  url: "/passorfailcoderelation",
  component: PassOrFailCodeRelationComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'passorfailcoderelation',
//   loadComponent: () => import('./passorfailcoderelation.component').then(m => m.PassOrFailCodeRelationComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/passorfailcoderelation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('passOrFailCodeRelation')]);