import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { AssetClassificationQueryModule } from './assetClassificationQuery/assetClassificationQuery.module';
import { AssetClassificationListModule } from './assetClassificationList/assetClassificationList.module';
import { AssetClassificationFormViewModule } from './assetClassificationFormView/assetClassificationFormView.module';
import { AssetClassification }  from './assetClassification.component';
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
        AssetClassificationQueryModule, AssetClassificationListModule,
        AssetClassificationFormViewModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        AssetClassification
    ],
})
class AssetClassificationModule { }

export { AssetClassificationModule };
