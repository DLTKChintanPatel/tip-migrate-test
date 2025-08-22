import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RiPriorityByInspectionQueryModule } from './riPriorityByInspectionQuery/riPriorityByInspectionQuery.module';
import { RiPriorityByInspectionListModule } from './riPriorityByInspectionList/riPriorityByInspectionList.module';
import { RiPriorityByInspectionFormViewModule } from './riPriorityByInspectionFormView/riPriorityByInspectionFormView.module';
import { RiPriorityByInspection }  from './riPriorityByInspection.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
// import { GenericCodeMaintenanceTabsModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        RiPriorityByInspectionQueryModule,
        RiPriorityByInspectionListModule,
        RiPriorityByInspectionFormViewModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule
        // GenericCodeMaintenanceTabsModule - commented out due to wrong import path
        ,
        RiPriorityByInspection
    ],
})
export class RiPriorityByInspectionModule {}
