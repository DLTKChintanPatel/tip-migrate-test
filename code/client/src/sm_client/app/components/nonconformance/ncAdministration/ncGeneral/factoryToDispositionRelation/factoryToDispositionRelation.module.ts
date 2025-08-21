import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { FactoryToDispositionRelationQueryModule } from "./factoryToDispositionRelationQuery/factoryToDispositionRelationQuery.module";
import { FactoryToDispositionRelationListModule } from "./factoryToDispositionRelationList/factoryToDispositionRelationList.module";
import { FactoryToDispositionRelationResultModule } from "./factoryToDispositionRelationResult/factoryToDispositionRelationResult.module";
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { FactoryToDispositionRelation } from './factoryToDispositionRelation.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        FactoryToDispositionRelationQueryModule,
        FactoryToDispositionRelationListModule,
        FactoryToDispositionRelationResultModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule],
    declarations: [ FactoryToDispositionRelation ],})

class FactoryToDispositionRelationModule {}

export {FactoryToDispositionRelationModule};