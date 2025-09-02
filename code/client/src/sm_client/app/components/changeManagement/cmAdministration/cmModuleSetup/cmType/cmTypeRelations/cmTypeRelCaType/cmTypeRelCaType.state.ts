// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CmTypeRelCaTypeComponent } from './cmTypeRelCaType.component';

  name: "app.cmtype.cmtyperelations.cmtyperelcatype",
  url: "/cmtyperelcatype",
  component: CmTypeRelCaTypeComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'cmtyperelcatype',
//   loadComponent: () => import('./cmtyperelcatype.component').then(m => m.CmTypeRelCaTypeComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/cmtyperelcatype']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('cmTypeRelCaType')]);