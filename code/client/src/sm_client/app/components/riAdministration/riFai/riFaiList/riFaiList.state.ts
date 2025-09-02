// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { RiFaiList } from "./riFaiList.component";

    name: "app.rifai.rifailist",
    url: "/rifailist",
    component: RiFaiList,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'rifailist',
//   loadComponent: () => import('./rifailist.component').then(m => m.RiFaiList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/rifailist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riFaiList')]);