// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { RskTypeRelPotentialAreasOfImpact } from './rskTypeRelPotentialAreasOfImpact.component';

  name: "app.rsktype.rsktyperelations.rsktyperelpotentialareasofimpact",
  url: "/rsktyperelpotentialareasofimpact",
  component: RskTypeRelPotentialAreasOfImpact,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'rsktyperelpotentialareasofimpact',
//   loadComponent: () => import('./rsktyperelpotentialareasofimpact.component').then(m => m.RskTypeRelPotentialAreasOfImpact),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/rsktyperelpotentialareasofimpact']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('rskTypeRelPotentialAreasOfImpact')]);