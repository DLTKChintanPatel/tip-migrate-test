// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {IpInspectCreateUi} from 'src/sm_client/app/components/ipInspect/ipInspectCreateUi/ipInspectCreateUi.component';

  name: "app.iptypeparams.iptypeparamsuiconfig.ipinspectcreateuiuiconfigcreate",
  url: "/ipinspectcreateuiuiconfigcreate",
  component: IpInspectCreateUi,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'ipinspectcreateuiuiconfigcreate',
//   loadComponent: () => import('./iptypeparamsuiconfigcreate.component').then(m => m.IpInspectCreateUi),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/ipinspectcreateuiuiconfigcreate']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ipTypeParamsUiConfigCreate')]);