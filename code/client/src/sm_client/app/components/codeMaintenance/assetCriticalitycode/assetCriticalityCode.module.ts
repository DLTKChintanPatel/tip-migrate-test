import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { AssetCriticalityCodeQueryModule } from './assetCriticalityCodeQuery/assetCriticalityCodeQuery.module';
import { AssetCriticalityCodeListModule } from './assetCriticalityCodeList/assetCriticalityCodeList.module';
import { AssetCriticalityCodeFormViewModule } from './assetCriticalityCodeFormView/assetCriticalityCodeFormView.module';
import { AssetCriticalityCode }  from './assetCriticalityCode.component';
import { GenericCodeMaintenanceModule } from "../genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
// MIGRATION: State files will be converted to Angular Router routes
// import { assetCriticalityCodeState } from ...;
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    AssetCriticalityCodeQueryModule,
    AssetCriticalityCodeListModule,
    AssetCriticalityCodeFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ AssetCriticalityCode ],
  
})
class AssetCriticalityCodeModule { }

export { AssetCriticalityCodeModule };
