import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { ConsumableItemQueryModule } from './consumableItemQuery/consumableItemQuery.module';
import { ConsumableItemListModule } from './consumableItemList/consumableItemList.module';
import { ConsumableItemFormViewModule } from './consumableItemFormView/consumableItemFormView.module';
import { ConsumableItem }  from './consumableItem.component';
import { consumableItemState } from './consumableItem.state';
import { GenericCodeMaintenanceModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";

@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        consumableItemState
      ]
    }),
    ConsumableItemQueryModule,
    ConsumableItemListModule,
    ConsumableItemFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule,
  ],
  declarations: [ ConsumableItem ],
  entryComponents: []
})
class ConsumableItemModule { }

export { ConsumableItemModule };
