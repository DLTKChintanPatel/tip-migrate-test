import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { AssetRepairQueryModule } from './assetRepairQuery/assetRepairQuery.module';
import { AssetRepairListModule } from './assetRepairList/assetRepairList.module';
import { AssetRepairFormViewModule } from './assetRepairFormView/assetRepairFormView.module';
import { AssetRepair }  from './assetRepair.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { assetRepairState } from ...;
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    AssetRepairQueryModule,
    AssetRepairListModule,
    AssetRepairFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ AssetRepair ],
  
})
class AssetRepairModule { }

export { AssetRepairModule };
