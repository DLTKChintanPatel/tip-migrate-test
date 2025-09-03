// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router, state:
/*
import { TrainingManagementComponent } from "./trainingManagement.component";

export const trainingManagementState = {
    abstract: true;
    name: "app.trainingmanagement";
    url: "/trainingmanagement";
    component: TrainingManagementComponent
  };*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy, compatibility: this.navigationService.getRouteForState(stateName)
