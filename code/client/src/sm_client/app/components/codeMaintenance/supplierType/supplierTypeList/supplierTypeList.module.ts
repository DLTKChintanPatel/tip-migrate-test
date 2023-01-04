import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { supplierTypeListState } from './supplierTypeList.state';
import { SupplierTypeList } from './supplierTypeList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        supplierTypeListState
      ]
    }),
  ],
  declarations: [SupplierTypeList]
})
class SupplierTypeListModule { }

export { SupplierTypeListModule };
