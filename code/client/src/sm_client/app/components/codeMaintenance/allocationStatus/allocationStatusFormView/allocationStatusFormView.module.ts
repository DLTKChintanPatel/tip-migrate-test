import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { allocationStatusFormViewState } from './allocationStatusFormView.state';
import { AllocationStatusFormView } from './allocationStatusFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    GridModule,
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
