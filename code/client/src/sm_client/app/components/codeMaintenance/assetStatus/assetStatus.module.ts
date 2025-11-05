import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
// MIGRATION: UI-Router removed

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";

import { AssetStatusQueryModule } from './assetStatusQuery/assetStatusQuery.module';
import { AssetstatuslistModule } from './assetStatusList/assetStatusList.module';
import { AssetStatusFormViewModule } from './assetStatusFormView/assetStatusFormView.module';
import { AssetStatus }  from './assetStatus.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        AssetStatusQueryModule, AssetstatuslistModule,
        AssetStatusFormViewModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule
        // MIGRATION: AssetStatus removed - now standalone component
    ],
})
class AssetStatusModule { }

export { AssetStatusModule };
