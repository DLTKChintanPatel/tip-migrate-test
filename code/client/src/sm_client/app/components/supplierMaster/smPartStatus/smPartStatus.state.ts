// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { SmPartStatusComponent } from './smPartStatus.component';

  name: "app.suppliermaster.smpartstatus",
  url: "/smpartstatus",
  component: SmPartStatusComponent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.convertStateToRoute(stateName)

// Angular Router equivalent:
// {
//   path: 'smpartstatus',
//   loadComponent: () => import('./smpartstatus.component').then(m => m.SmPartStatusComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/smpartstatus'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.convertStateToRoute('smPartStatus')])