import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { SupplierCommAdminQueryModule } from './supplierCommAdminQuery/supplierCommAdminQuery.module';
import { SupplierCommAdminListModule } from './supplierCommAdminList/supplierCommAdminList.module';
import { SupplierCommAdminFormViewModule } from './supplierCommAdminFormView/supplierCommAdminFormView.module';
import { SupplierCommAdmin }  from './supplierCommAdmin.component';
import { supplierCommAdminState } from './supplierCommAdmin.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        supplierCommAdminState
      ]
    }),
    SupplierCommAdminQueryModule,
    SupplierCommAdminListModule,
    SupplierCommAdminFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ SupplierCommAdmin ],
  entryComponents: []
})
class SupplierCommAdminModule { }

export { SupplierCommAdminModule };
