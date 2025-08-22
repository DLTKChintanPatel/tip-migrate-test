import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { FactoryToDefectRelationQueryModule } from './factoryToDefectRelationQuery/factoryToDefectRelationQuery.module';
import { FactoryToDefectRelationListModule } from './factoryToDefectRelationList/factoryToDefectRelationList.module';
import { FactoryToDefectRelationDefectCodeModule } from './factoryToDefectRelationDefectCode/factoryToDefectRelationDefectCode.module';
import { FactoryToDefectRelation }  from './factoryToDefectRelation.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { FormsModule } from '@angular/forms';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        FactoryToDefectRelationQueryModule,
        FactoryToDefectRelationListModule,
        FactoryToDefectRelationDefectCodeModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        FactoryToDefectRelation
    ],
})
class FactoryToDefectRelationModule { }

export { FactoryToDefectRelationModule };
