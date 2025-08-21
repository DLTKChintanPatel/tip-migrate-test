import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

import { ProcessToDefectRelationQueryModule } from './processToDefectRelationQuery/processToDefectRelationQuery.module';
import { ProcessToDefectRelationListModule } from './processToDefectRelationList/processToDefectRelationList.module';
import { ProcessToDefectRelationDefectCodeModule } from './processToDefectRelationDefectCode/processToDefectRelationDefectCode.module';
import { ProcessToDefectRelation }  from './processToDefectRelation.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        ProcessToDefectRelationQueryModule,
        ProcessToDefectRelationListModule,
        ProcessToDefectRelationDefectCodeModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        ProcessToDefectRelation
    ],
})
class ProcessToDefectRelationModule { }

export { ProcessToDefectRelationModule };
