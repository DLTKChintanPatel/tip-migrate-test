import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { locationToFactoryRelationListState } from "./locationToFactoryRelationList.state";
import { LocationToFactoryRelationListComponent } from "./locationToFactoryRelationList.component";
import { GenericCodeMaintenanceListModule } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [locationToFactoryRelationListState]
    }),
  ],
  declarations: [LocationToFactoryRelationListComponent],
})
export class LocationToFactoryRelationListModule {}