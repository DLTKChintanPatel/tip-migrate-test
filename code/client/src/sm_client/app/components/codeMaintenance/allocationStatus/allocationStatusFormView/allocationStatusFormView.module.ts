import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { allocationStatusFormViewState } from ...;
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [AllocationStatusFormView]
})
class AllocationStatusFormViewModule { }

export { AllocationStatusFormViewModule };
