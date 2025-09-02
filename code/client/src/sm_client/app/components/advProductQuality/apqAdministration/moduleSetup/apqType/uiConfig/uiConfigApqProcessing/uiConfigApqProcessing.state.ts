// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { ApqProcessingComponent } from 'src/sm_client/app/components/advProductQuality/apqProcessing/apqProcessing.component';

  name: "app.apqtype.apqtypeuiconfig.apqprocessing",
  url: "/apqprocessing",
  component: ApqProcessingComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'apqprocessing',
//   loadComponent: () => import('./apqtypeuiconfigapqprocessing.component').then(m => m.ApqProcessingComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/apqprocessing']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('apqTypeUiConfigApqProcessing')]);