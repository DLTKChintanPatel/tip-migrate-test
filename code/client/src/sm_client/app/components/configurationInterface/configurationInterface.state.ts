// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { ConfigurationInterfaceComponent } from "./configurationInterface.component";

  name: "app.configurationinterface",
  url: "/configurationinterface",
  component: ConfigurationInterfaceComponent,
  abstract: true,
  params:   {
    "listData":        null,
    "agentData":       null,
    "currentBuRecord": null
},
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'configurationinterface',
//   loadComponent: () => import('./configurationinterface.component').then(m => m.ConfigurationInterfaceComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/configurationinterface'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('configurationInterface')])