// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { SpecificCalibrationListComponent } from "./specificCalibrationList.component";

    name: 'app.specificcalibration.specificcalibrationlist',
    url: '/specificcalibrationlist',
    component: SpecificCalibrationListComponent,
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'specificcalibrationlist',
//   loadComponent: () => import('./specificcalibrationlist.component').then(m => m.SpecificCalibrationListComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/specificcalibrationlist'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('specificCalibrationList')])