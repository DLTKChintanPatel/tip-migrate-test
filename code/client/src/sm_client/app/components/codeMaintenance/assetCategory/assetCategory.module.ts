import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { AssetCategoryQueryModule } from './assetCategoryQuery/assetCategoryQuery.module';
import { AssetCategoryListModule } from './assetCategoryList/assetCategoryList.module';
import { AssetCategoryFormViewModule } from './assetCategoryFormView/assetCategoryFormView.module';
import { AssetCategory }  from './assetCategory.component';
import { assetCategoryState } from './assetCategory.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        assetCategoryState
      ]
    }),
    AssetCategoryQueryModule,
    AssetCategoryListModule,
    AssetCategoryFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ AssetCategory ],
  entryComponents: []
})
class AssetCategoryModule { }

export { AssetCategoryModule };
