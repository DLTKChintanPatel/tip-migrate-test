import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { supplierStatusListState } from './supplierStatusList.state';
import { SupplierStatusList } from './supplierStatusList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        supplierStatusListState
      ]
    }),
  ],
  declarations: [SupplierStatusList]
})
class SupplierStatusListModule { }

export { SupplierStatusListModule };
