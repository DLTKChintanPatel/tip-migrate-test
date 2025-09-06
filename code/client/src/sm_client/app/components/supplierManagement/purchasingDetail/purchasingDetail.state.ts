// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { PurchasingDetail } from "./purchasingDetail.component";

    // Modify @name and @url to state and URL required. Present in controller (parent level) or app.controller.js
    name: 'app.suppliermanagement.purchasingdetail',
    url: '/purchasingdetail',
    component: PurchasingDetail,
    // remove abstract: true if single page module.
    abstract: true
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)
