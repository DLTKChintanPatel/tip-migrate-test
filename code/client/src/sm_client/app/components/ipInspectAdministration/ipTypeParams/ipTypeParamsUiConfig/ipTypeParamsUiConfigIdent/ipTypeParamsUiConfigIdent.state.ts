// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {IpInspectIdent} from 'src/sm_client/app/components/ipInspect/ipInspectIdent/ipInspectIdent.component';

  name: "app.iptypeparams.iptypeparamsuiconfig.ipinspectidentuiconfigidentification",
  url: "/ipinspectidentuiconfigidentification",
  component: IpInspectIdent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'ipinspectidentuiconfigidentification',
//   loadComponent: () => import('./iptypeparamsuiconfigident.component').then(m => m.IpInspectIdent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/ipinspectidentuiconfigidentification']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ipTypeParamsUiConfigIdent')]);