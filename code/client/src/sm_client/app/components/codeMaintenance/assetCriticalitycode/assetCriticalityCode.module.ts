import { CommonModule } from "@angular/common";
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { AssetcriticalitycodequeryModule } from './assetCriticalitycodeQuery/assetCriticalityCodeQuery.module';
import { AssetcriticalitycodelistModule } from './assetCriticalitycodeList/assetCriticalityCodeList.module';
import { AssetCriticalityCodeFormViewModule } from './assetCriticalitycodeFormView/assetCriticalityCodeFormView.module';
import { AssetCriticalityCode }  from './assetCriticalityCode.component';
import { GenericCodeMaintenanceModule } from "../genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        AssetcriticalitycodequeryModule,
        AssetcriticalitycodelistModule,
        AssetCriticalityCodeFormViewModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule
        // MIGRATION: AssetCriticalityCode removed - now standalone component
    ],
})
class AssetCriticalityCodeModule { }

export { AssetCriticalityCodeModule };
