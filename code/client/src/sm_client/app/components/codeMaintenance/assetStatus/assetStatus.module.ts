import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { AssetStatusQueryModule } from './assetStatusQuery/assetStatusQuery.module';
import { AssetStatusListModule } from './assetStatusList/assetStatusList.module';
import { AssetStatusFormViewModule } from './assetStatusFormView/assetStatusFormView.module';
import { AssetStatus }  from './assetStatus.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { assetStatusState } from ...;
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        AssetStatusQueryModule,AssetStatusListModule,
    AssetStatusFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ AssetStatus ],
  
})
class AssetStatusModule { }

export { AssetStatusModule };
