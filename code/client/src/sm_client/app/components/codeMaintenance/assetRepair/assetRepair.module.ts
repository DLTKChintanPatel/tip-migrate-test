import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { FormsModule } from "@angular/forms";
import { AssetRepairQueryModule } from './assetRepairQuery/assetRepairQuery.module';
import { AssetRepairListModule } from './assetRepairList/assetRepairList.module';
import { AssetRepairFormViewModule } from './assetRepairFormView/assetRepairFormView.module';
import { AssetRepair }  from './assetRepair.component';
import { assetRepairState } from './assetRepair.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        assetRepairState
      ]
    }),
    AssetRepairQueryModule,
    AssetRepairListModule,
    AssetRepairFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ AssetRepair ],
  entryComponents: []
})
class AssetRepairModule { }

export { AssetRepairModule };
