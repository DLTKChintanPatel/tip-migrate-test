// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {SourceCodeFormView} from './sourceCodeFormView.component';

  name: "app.codemaintenance.sourcecode.sourcecodeformview";
  url: "/sourcecodeformview";
  component: SourceCodeFormView
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'sourcecodeformview',
//   loadComponent: () => import('./sourcecodeformview.component').then(m => m.SourceCodeFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/sourcecodeformview'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('sourceCodeFormView')])