import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { supplierTypeFormViewState } from './supplierTypeFormView.state';
import { SupplierTypeFormView } from './supplierTypeFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        supplierTypeFormViewState
      ]
    }),
  ],
  declarations: [SupplierTypeFormView]
})
class SupplierTypeFormViewModule { }

export { SupplierTypeFormViewModule };
