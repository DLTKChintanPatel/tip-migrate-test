// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {LetterList} from './letterList.component';

    name: "app.suppliermanagement.suppliercommadmin.letterlist";
    url: "/letterlist";
    component: LetterList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'letterlist',
//   loadComponent: () => import('./letterlist.component').then(m => m.LetterList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/letterlist'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('letterList')])