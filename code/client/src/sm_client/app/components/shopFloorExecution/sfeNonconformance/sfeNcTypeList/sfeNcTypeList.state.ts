// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
// // export const sfeNcTypeListState: Ng2StateDeclaration = {
//   name: 'app.shopfloorexecution.sfenonconformance.sfenctypelist',
//   url:  '/sfenctypelist',
//   component: NcType,
// };*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'sfenctypelist',
//   loadComponent: () => import('./sfenctypelist.component').then(m => m.NcType),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/sfenctypelist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('sfeNcTypeList')]);