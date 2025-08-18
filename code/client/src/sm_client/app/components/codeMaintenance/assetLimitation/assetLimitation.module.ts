import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { AssetLimitationQueryModule } from './assetLimitationQuery/assetLimitationQuery.module';
import { AssetLimitationListModule } from './assetLimitationList/assetLimitationList.module';
import { AssetLimitationFormViewModule } from './assetLimitationFormView/assetLimitationFormView.module';
import { AssetLimitation }  from './assetLimitation.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { assetLimitationState } from ...;
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    AssetLimitationQueryModule,
    AssetLimitationListModule,
    AssetLimitationFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ AssetLimitation ],
  
})
class AssetLimitationModule { }

export { AssetLimitationModule };
