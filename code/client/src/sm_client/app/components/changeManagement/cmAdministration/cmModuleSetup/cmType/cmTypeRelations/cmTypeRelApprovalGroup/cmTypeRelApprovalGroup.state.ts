// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CmTypeRelApprovalGroupComponent } from './cmTypeRelApprovalGroup.component';

  name: "app.cmtype.cmtyperelations.cmtyperelapprovalgroup",
  url: "/cmtyperelapprovalgroup",
  component: CmTypeRelApprovalGroupComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'cmtyperelapprovalgroup',
//   loadComponent: () => import('./cmtyperelapprovalgroup.component').then(m => m.CmTypeRelApprovalGroupComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/cmtyperelapprovalgroup']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('cmTypeRelApprovalGroup')]);