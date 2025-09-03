// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {PartGroupToCommonRelation} from './partGroupToCommonRelation.component';

export const partGroupToCommonRelationState : Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
  name: "app.partgrouptocommonrelation";
  url: "/partgrouptocommonrelation";
  component: PartGroupToCommonRelation,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)
