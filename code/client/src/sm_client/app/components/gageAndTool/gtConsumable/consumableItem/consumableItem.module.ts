import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { ConsumableItemQueryModule } from './consumableItemQuery/consumableItemQuery.module';
import { ConsumableItemListModule } from './consumableItemList/consumableItemList.module';
import { ConsumableItemFormViewModule } from './consumableItemFormView/consumableItemFormView.module';
import { ConsumableItem }  from './consumableItem.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { consumableItemState } from ...;
import { GenericCodeMaintenanceModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";

@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    ConsumableItemQueryModule,
    ConsumableItemListModule,
    ConsumableItemFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule,
  ],
  declarations: [ ConsumableItem ],
  
})
class ConsumableItemModule { }

export { ConsumableItemModule };
