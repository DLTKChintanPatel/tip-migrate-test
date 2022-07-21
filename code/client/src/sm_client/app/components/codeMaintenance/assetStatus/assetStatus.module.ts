import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { AssetStatusQueryModule } from './assetStatusQuery/assetStatusQuery.module';
import { AssetStatusListModule } from './assetStatusList/assetStatusList.module';
import { AssetStatusFormViewModule } from './assetStatusFormView/assetStatusFormView.module';
import { AssetStatus }  from './assetStatus.component';
import { assetStatusState } from './assetStatus.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        assetStatusState
      ]
    }),
    AssetStatusQueryModule,
    AssetStatusListModule,
    AssetStatusFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ AssetStatus ],
  entryComponents: []
})
class AssetStatusModule { }

export { AssetStatusModule };
