import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { allocationStatusFormViewState } from './allocationStatusFormView.state';
import { AllocationStatusFormView } from './allocationStatusFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { DxTextBoxModule } from 'devextreme-angular';

@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    GridModule,
    DxTextBoxModule,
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
