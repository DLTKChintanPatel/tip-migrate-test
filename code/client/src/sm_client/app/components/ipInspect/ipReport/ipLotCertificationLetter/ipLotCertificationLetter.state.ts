// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {IpLotCertificationLetter} from './ipLotCertificationLetter.component';

  name: "app.iplotcertificationletter";
  url: "/iplotcertificationletter";
  component: IpLotCertificationLetter,
  abstract: false
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'iplotcertificationletter',
//   loadComponent: () => import('./iplotcertificationletter.component').then(m => m.IpLotCertificationLetter),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/iplotcertificationletter'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ipLotCertificationLetter')])