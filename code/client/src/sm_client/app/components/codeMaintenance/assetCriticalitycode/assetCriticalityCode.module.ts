import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { AssetCriticalityCodeQueryModule } from './assetCriticalityCodeQuery/assetCriticalityCodeQuery.module';
import { AssetCriticalityCodeListModule } from './assetCriticalityCodeList/assetCriticalityCodeList.module';
import { AssetCriticalityCodeFormViewModule } from './assetCriticalityCodeFormView/assetCriticalityCodeFormView.module';
import { AssetCriticalityCode }  from './assetCriticalityCode.component';
import { GenericCodeMaintenanceModule } from "../genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { assetCriticalityCodeState } from "./assetCriticalityCode.state";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        assetCriticalityCodeState
      ]
    }),
    AssetCriticalityCodeQueryModule,
    AssetCriticalityCodeListModule,
    AssetCriticalityCodeFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ AssetCriticalityCode ],
  entryComponents: []
})
class AssetCriticalityCodeModule { }

export { AssetCriticalityCodeModule };
