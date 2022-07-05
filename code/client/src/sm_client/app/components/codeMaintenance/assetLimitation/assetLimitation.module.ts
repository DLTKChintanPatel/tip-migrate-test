import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { AssetLimitationQueryModule } from './assetLimitationQuery/assetLimitationQuery.module';
import { AssetLimitationListModule } from './assetLimitationList/assetLimitationList.module';
import { AssetLimitationFormViewModule } from './assetLimitationFormView/assetLimitationFormView.module';
import { AssetLimitation }  from './assetLimitation.component';
import { assetLimitationState } from './assetLimitation.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        assetLimitationState
      ]
    }),
    AssetLimitationQueryModule,
    AssetLimitationListModule,
    AssetLimitationFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ AssetLimitation ],
  entryComponents: []
})
class AssetLimitationModule { }

export { AssetLimitationModule };
