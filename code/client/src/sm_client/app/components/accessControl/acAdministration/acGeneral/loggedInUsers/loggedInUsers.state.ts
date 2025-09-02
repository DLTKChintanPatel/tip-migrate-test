// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { LoggedInUsersComponent } from "./loggedInUsers.component";

    name : "app.accesscontrol.loggedinusers",
    url : "/loggedinusers",
    component : LoggedInUsersComponent,
    abstract : true
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)
