import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { programToNcrApprovalRelationResultState } from './programToNcrApprovalRelationResult.state';
import { ProgramToNcrApprovalRelationResult } from './programToNcrApprovalRelationResult.component';
import { CommonModule } from '@angular/common';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { DxTextBoxModule } from 'devextreme-angular';


@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    DxTextBoxModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    LoginIdFindFormModule,
    GridModule,
    UIRouterModule.forChild({
      states: [
        programToNcrApprovalRelationResultState
      ]
    }),
  ],
  declarations: [ProgramToNcrApprovalRelationResult]
})
class ProgramToNcrApprovalRelationResultModule { }

export { ProgramToNcrApprovalRelationResultModule };
