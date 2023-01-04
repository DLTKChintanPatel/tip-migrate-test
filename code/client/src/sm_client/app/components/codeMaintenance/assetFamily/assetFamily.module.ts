import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { FormsModule } from "@angular/forms";

import { AssetFamilyQueryModule } from './assetFamilyQuery/assetFamilyQuery.module';
import { AssetFamilyListModule } from './assetFamilyList/assetFamilyList.module';
import { AssetFamilyFormViewModule } from './assetFamilyFormView/assetFamilyFormView.module';
import { AssetFamily }  from './assetFamily.component';
import { assetFamilyState } from './assetFamily.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        assetFamilyState
      ]
    }),
    AssetFamilyQueryModule,
    AssetFamilyListModule,
    AssetFamilyFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ AssetFamily ],
  entryComponents: []
})
class AssetFamilyModule { }

export { AssetFamilyModule };
