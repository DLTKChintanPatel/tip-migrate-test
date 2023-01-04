import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { inventoryStatusFormViewState } from './inventoryStatusFormView.state';
import { InventoryStatusFormView } from './inventoryStatusFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        inventoryStatusFormViewState
      ]
    }),
  ],
  declarations: [InventoryStatusFormView]
})
class InventoryStatusFormViewModule { }

export { InventoryStatusFormViewModule };
