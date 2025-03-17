import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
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
		TipTrimSpaceModule,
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
