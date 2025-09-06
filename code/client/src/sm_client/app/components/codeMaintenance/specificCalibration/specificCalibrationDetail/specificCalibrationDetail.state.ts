// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { SpecificCalibrationDetailComponent } from "./specificCalibrationDetail.component";

    name: 'app.specificcalibration.specificcalibrationdetail',
    url: '/specificcalibrationdetail',
    component: SpecificCalibrationDetailComponent
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'specificcalibrationdetail',
//   loadComponent: () => import('./specificcalibrationdetail.component').then(m => m.SpecificCalibrationDetailComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/specificcalibrationdetail'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('specificCalibrationDetail')])