// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { SpecificCalibrationQueryComponent } from "./specificCalibrationQuery.component";

    name: 'app.specificcalibration.specificcalibrationquery';
    url: '/specificcalibrationquery';
    component: SpecificCalibrationQueryComponent
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'specificcalibrationquery',
//   loadComponent: () => import('./specificcalibrationquery.component').then(m => m.SpecificCalibrationQueryComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/specificcalibrationquery'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('specificCalibrationQuery')])