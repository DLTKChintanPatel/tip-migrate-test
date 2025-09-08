// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CmTypeCommentsComponent } from "./cmTypeComments.component";

  name: "app.cmtype.cmtypecomments",
  url: "/cmtypecomments",
  component: CmTypeCommentsComponent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.convertStateToRoute(stateName)

// Angular Router equivalent:
// {
//   path: 'cmtypecomments',
//   loadComponent: () => import('./cmtypecomments.component').then(m => m.CmTypeCommentsComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/cmtypecomments'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.convertStateToRoute('cmTypeComments')])