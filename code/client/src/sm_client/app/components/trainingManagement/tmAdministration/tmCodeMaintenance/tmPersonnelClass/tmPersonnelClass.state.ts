// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { TmPersonnelClassComponent } from './tmPersonnelClass.component';

    name: "app.trainingmanagement.tmpersonnelclass",
    url: "/tmpersonnelclass",
    component: TmPersonnelClassComponent,
    abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'tmpersonnelclass',
//   loadComponent: () => import('./tmpersonnelclass.component').then(m => m.TmPersonnelClassComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/tmpersonnelclass']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('tmPersonnelClass')]);