import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";

import { TmTrainingTypeQueryModule } from './tmTrainingTypeQuery/tmTrainingTypeQuery.module';
import { TmTrainingTypeListModule } from './tmTrainingTypeList/tmTrainingTypeList.module';
import { TmTrainingTypeFormViewModule } from './tmTrainingTypeFormView/tmTrainingTypeFormView.module';
import { TmTrainingType }  from './tmTrainingType.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
// Removed incorrect import - GenericCodeMaintenanceTabsModule should come from proper module path

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        TmTrainingTypeQueryModule, TmTrainingTypeListModule,
        TmTrainingTypeFormViewModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        TmTrainingType
    ],
    exports: [TmTrainingType]
})
export class TmTrainingTypeModule {}
