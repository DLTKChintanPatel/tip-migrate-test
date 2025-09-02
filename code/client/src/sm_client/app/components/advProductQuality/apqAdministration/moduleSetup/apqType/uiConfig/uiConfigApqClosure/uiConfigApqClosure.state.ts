// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { ApqClosureComponent } from 'src/sm_client/app/components/advProductQuality/apqClosure/apqClosure.component';

  name: "app.apqtype.apqtypeuiconfig.apqclosure",
  url: "/apqclosure",
  component: ApqClosureComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'apqclosure',
//   loadComponent: () => import('./apqtypeuiconfigapqclosure.component').then(m => m.ApqClosureComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/apqclosure']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('apqTypeUiConfigApqClosure')]);