import { CommonModule } from "@angular/common";
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

import { SampleAdjustQueryModule } from './sampleAdjustQuery/sampleAdjustQuery.module';
import { SampleAdjustListModule } from './sampleAdjustList/sampleAdjustList.module';
import { SampleAdjustFormViewModule } from './sampleAdjustFormView/sampleAdjustFormView.module';
import { SampleAdjust }  from './sampleAdjust.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        SampleAdjustQueryModule,
        SampleAdjustListModule,
        SampleAdjustFormViewModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        SampleAdjust
    ],
})
export class SampleAdjustModule {}
