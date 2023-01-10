import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { supplierCommAdminListState } from './supplierCommAdminList.state';
import { SupplierCommAdminList } from './supplierCommAdminList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        supplierCommAdminListState
      ]
    }),
  ],
  declarations: [SupplierCommAdminList]
})
class SupplierCommAdminListModule { }

export { SupplierCommAdminListModule };
