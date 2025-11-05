import { CommonModule } from "@angular/common";
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

import { AssetLimitationQueryModule } from './assetLimitationQuery/assetLimitationQuery.module';
import { AssetLimitationListModule } from './assetLimitationList/assetLimitationList.module';
import { AssetLimitationFormViewModule } from './assetLimitationFormView/assetLimitationFormView.module';
import { AssetLimitation }  from './assetLimitation.component';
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
        AssetLimitationQueryModule,
        AssetLimitationListModule,
        AssetLimitationFormViewModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule
        // MIGRATION: AssetLimitation removed - now standalone component
    ],
})
class AssetLimitationModule { }

export { AssetLimitationModule };
