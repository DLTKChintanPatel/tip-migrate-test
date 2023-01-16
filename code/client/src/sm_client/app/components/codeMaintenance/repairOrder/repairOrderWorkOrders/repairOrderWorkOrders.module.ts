import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { repairOrderWorkOrdersState } from './repairOrderWorkOrders.state';
import { RepairOrderWorkOrders } from './repairOrderWorkOrders.component';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    GridModule,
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