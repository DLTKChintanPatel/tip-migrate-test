import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { repairOrderWorkOrdersState } from './repairOrderWorkOrders.state';
import { RepairOrderWorkOrders } from './repairOrderWorkOrders.component';
import { DevExtremeModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { CommonModule } from "@angular/common";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
    TipAttributeDirectivesModule,
    DevExtremeModule,
    UIRouterModule.forChild({
      states: [
        repairOrderWorkOrdersState
      ]
    }),
  ],
  declarations: [RepairOrderWorkOrders]
})
class RepairOrderWorkOrdersModule { }

export { RepairOrderWorkOrdersModule };