import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { locationToWorkCenterRelationListState } from "./locationToWorkCenterRelationList.state";
import { LocationToWorkCenterRelationListComponent } from "./locationToWorkCenterRelationList.component"; 
import { GenericCodeMaintenanceListModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [locationToWorkCenterRelationListState]
    }),
  ],
  declarations: [LocationToWorkCenterRelationListComponent],
})
export class LocationToWorkCenterRelationListModule {}