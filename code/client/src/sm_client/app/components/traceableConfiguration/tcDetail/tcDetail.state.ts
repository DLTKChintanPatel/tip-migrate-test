// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
'use strict';
import { TcDetail } from "./tcDetail.component";

  name: "app.traceableconfiguration.tcdetail",
  url: "/tcdetail",
  component: TcDetail,
  params: {
    "serialNum":      null,
    "lotCode":        null,
    "dateCode":       null,
    "traceCode":      null,
    "heatCode":       null,
    "partNumber":     null,
    "workOrder":      null,
    "receiverNumber": null,
    "ipsn":           null,
    "snSetup":        null,
    "snPwadmin":      null,
    "ulsn":           null,
    "accessType":     null
},
  
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'tcdetail',
//   loadComponent: () => import('./tcdetail.component').then(m => m.TcDetail),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/tcdetail'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('TcDetail')])