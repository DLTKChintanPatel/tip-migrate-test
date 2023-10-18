import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { locationToFactoryRelationState } from "./locationToFactoryRelation.state";
import { LocationToFactoryRelationComponent } from "./locationToFactoryRelation.component";
import { LocationToFactoryRelationQueryModule } from "./locationToFactoryRelationQuery/locationToFactoryRelationQuery.module";
import { LocationToFactoryRelationListModule } from "./locationToFactoryRelationList/locationToFactoryRelationList.module";
import { LocationToFactoryRelationResultModule } from "./locationToFactoryRelationResult/locationToFactoryRelationResult.module";
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    LocationToFactoryRelationQueryModule,
    LocationToFactoryRelationListModule,
    LocationToFactoryRelationResultModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule,
    UIRouterModule.forChild({
      states: [locationToFactoryRelationState]
    }),
  ],
  declarations: [LocationToFactoryRelationComponent],
})
export class LocationToFactoryRelationModule {}