// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { DataSegmentExportListComponent } from "./dataSegmentExportList.component";

    name: 'app.datasegmentexport.datasegmentexportlist';
    url: '/datasegmentexportlist';
    component: DataSegmentExportListComponent
}
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'datasegmentexportlist',
//   loadComponent: () => import('./datasegmentexportlist.component').then(m => m.DataSegmentExportListComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/datasegmentexportlist'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('dataSegmentExportList')])