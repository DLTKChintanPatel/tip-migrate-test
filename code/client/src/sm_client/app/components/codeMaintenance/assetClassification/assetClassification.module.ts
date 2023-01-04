import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { AssetClassificationQueryModule } from './assetClassificationQuery/assetClassificationQuery.module';
import { AssetClassificationListModule } from './assetClassificationList/assetClassificationList.module';
import { AssetClassificationFormViewModule } from './assetClassificationFormView/assetClassificationFormView.module';
import { AssetClassification }  from './assetClassification.component';
import { GenericCodeMaintenanceModule } from "../genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { assetClassificationState } from "./assetClassification.state";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        assetClassificationState
      ]
    }),
    AssetClassificationQueryModule,
    AssetClassificationListModule,
    AssetClassificationFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ AssetClassification ],
  entryComponents: []
})
class AssetClassificationModule { }

export { AssetClassificationModule };
