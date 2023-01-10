import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { supplierCommAdminFormViewState } from './supplierCommAdminFormView.state';
import { SupplierCommAdminFormView } from './supplierCommAdminFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        supplierCommAdminFormViewState
      ]
    }),
  ],
  declarations: [SupplierCommAdminFormView]
})
class SupplierCommAdminFormViewModule { }

export { SupplierCommAdminFormViewModule };
