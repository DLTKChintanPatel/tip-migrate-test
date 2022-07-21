import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { supplierStatusFormViewState } from './supplierStatusFormView.state';
import { SupplierStatusFormView } from './supplierStatusFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { CommonModule } from "@angular/common";

@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        supplierStatusFormViewState
      ]
    }),
  ],
  declarations: [SupplierStatusFormView]
})
class SupplierStatusFormViewModule { }

export { SupplierStatusFormViewModule };
