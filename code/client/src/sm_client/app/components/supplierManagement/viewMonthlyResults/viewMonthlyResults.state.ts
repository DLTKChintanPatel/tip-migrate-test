// MIGRATION: NavigationService import removed - not used in state file
// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { ViewMonthlyResults } from "./viewMonthlyResults.component";

    name: 'app.suppliermanagement.viewmonthlyresults',
    url: 'viewmonthlyresults',
    component: ViewMonthlyResults;
    abstract: true
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)
