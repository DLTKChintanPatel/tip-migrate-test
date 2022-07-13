import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { allocationStatusFormViewState } from './allocationStatusFormView.state';
import { AllocationStatusFormView } from './allocationStatusFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        allocationStatusFormViewState
      ]
    }),
  ],
  declarations: [AllocationStatusFormView]
})
class AllocationStatusFormViewModule { }

export { AllocationStatusFormViewModule };
