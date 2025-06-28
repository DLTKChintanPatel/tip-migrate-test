import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { FactoryToDispositionRelationQueryModule } from "./factoryToDispositionRelationQuery/factoryToDispositionRelationQuery.module";
import { FactoryToDispositionRelationListModule } from "./factoryToDispositionRelationList/factoryToDispositionRelationList.module";
import { FactoryToDispositionRelationResultModule } from "./factoryToDispositionRelationResult/factoryToDispositionRelationResult.module";
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { factoryToDispositionRelationState } from "./factoryToDispositionRelation.state";
import { FactoryToDispositionRelation } from "./factoryToDispositionRelation.component";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
          states: [
            factoryToDispositionRelationState
          ]
        }),
        FactoryToDispositionRelationQueryModule,
        FactoryToDispositionRelationListModule,
        FactoryToDispositionRelationResultModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
    ],
    declarations: [ FactoryToDispositionRelation ],
})

class FactoryToDispositionRelationModule {}

export {FactoryToDispositionRelationModule};