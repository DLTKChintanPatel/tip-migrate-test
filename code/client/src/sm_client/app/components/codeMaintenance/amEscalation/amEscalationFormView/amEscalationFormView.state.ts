// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {AmEscalationFormView} from './amEscalationFormView.component';

  name: "app.amescalation.amescalationform",
  url: "/amescalationform",
  component: AmEscalationFormView
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'amescalationform',
//   loadComponent: () => import('./amescalationformview.component').then(m => m.AmEscalationFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/amescalationform']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('amEscalationFormView')]);