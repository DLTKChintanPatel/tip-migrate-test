// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
//
import { CmReports } from "./cmReports.component";

// MIGRATION: UI-Router state converted to Angular Router - see routing module
/* export const cmReportsState : Ng2StateDeclaration = {
    //* Modify @name and @url to state and URL required. Present in controller (parent level) or app.controller.js //
    name: 'app.cmreports',
    url: '/cmreports',
    component: CmReports
}/ */

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)
