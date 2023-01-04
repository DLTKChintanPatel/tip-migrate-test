import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { SupplierTypeQueryModule } from './supplierTypeQuery/supplierTypeQuery.module';
import { SupplierTypeListModule } from './supplierTypeList/supplierTypeList.module';
import { SupplierTypeFormViewModule } from './supplierTypeFormView/supplierTypeFormView.module';
import { SupplierType }  from './supplierType.component';
import { supplierTypeState } from './supplierType.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        supplierTypeState
      ]
    }),
    SupplierTypeQueryModule,
    SupplierTypeListModule,
    SupplierTypeFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ SupplierType ],
  entryComponents: []
})
class SupplierTypeModule { }

export { SupplierTypeModule };
