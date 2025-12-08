// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {SourceCodeQuery} from './sourceCodeQuery.component';

  name: "app.codemaintenance.sourcecode.sourcecodequery",
  url: "/sourcecodequery",
  component: SourceCodeQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.convertStateToRoute(stateName)

// Angular Router equivalent:
// {
//   path: 'sourcecodequery',
//   loadComponent: () => import('./sourcecodequery.component').then(m => m.SourceCodeQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/sourcecodequery'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.convertStateToRoute('sourceCodeQuery')])