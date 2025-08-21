import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { FormsModule } from "@angular/forms";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { LocationToFactoryRelationComponent } from "./locationToFactoryRelation.component";
import { LocationToFactoryRelationQueryModule } from "./locationToFactoryRelationQuery/locationToFactoryRelationQuery.module";
import { LocationToFactoryRelationListModule } from "./locationToFactoryRelationList/locationToFactoryRelationList.module";
import { LocationToFactoryRelationResultModule } from "./locationToFactoryRelationResult/locationToFactoryRelationResult.module";
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module';

@NgModule({
    imports: [
        FormsModule,
        LocationToFactoryRelationQueryModule,
        LocationToFactoryRelationListModule,
        LocationToFactoryRelationResultModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        LocationToFactoryRelationComponent
    ],
})
export class LocationToFactoryRelationModule {}