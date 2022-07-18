import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";


import { InventoryStatusListModule } from './inventoryStatusList/inventoryStatusList.module';
import { InventoryStatusFormViewModule } from './inventoryStatusFormView/inventoryStatusFormView.module';
import { InventoryStatus }  from './inventoryStatus.component';
import { inventoryStatusState } from './inventoryStatus.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        inventoryStatusState
      ]
    }),
    InventoryStatusListModule,
    InventoryStatusFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ InventoryStatus ],
  entryComponents: []
})
class InventoryStatusModule { }

export { InventoryStatusModule };
