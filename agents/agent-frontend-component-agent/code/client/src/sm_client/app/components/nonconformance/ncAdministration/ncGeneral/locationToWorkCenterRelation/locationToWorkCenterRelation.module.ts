import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { FormsModule } from "@angular/forms";
import { locationToWorkCenterRelationState } from "./locationToWorkCenterRelation.state";
import { LocationToWorkCenterRelationComponent } from "./locationToWorkCenterRelation.component";
import { LocationToWorkCenterRelationQueryModule } from "./locationToWorkCenterRelationQuery/locationToWorkCenterRelationQuery.module";
import { LocationToWorkCenterRelationListModule } from "./locationToWorkCenterRelationList/locationToWorkCenterRelationList.module";
import { LocationToWorkCenterRelationResultModule } from "./locationToWorkCenterRelationResult/locationToWorkCenterRelationResult.module";
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";

@NgModule({
  imports: [
    FormsModule,
    LocationToWorkCenterRelationQueryModule,
    LocationToWorkCenterRelationListModule,
    LocationToWorkCenterRelationResultModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule,
    UIRouterModule.forChild({
      states: [locationToWorkCenterRelationState]
    }),
  ],
  declarations: [LocationToWorkCenterRelationComponent],
})
export class LocationToWorkCenterRelationModule {}