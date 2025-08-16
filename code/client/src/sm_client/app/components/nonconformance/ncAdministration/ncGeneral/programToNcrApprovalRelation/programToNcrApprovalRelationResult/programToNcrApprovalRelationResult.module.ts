import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { programToNcrApprovalRelationResultState } from './programToNcrApprovalRelationResult.state';
import { ProgramToNcrApprovalRelationResult } from './programToNcrApprovalRelationResult.component';
import { CommonModule } from '@angular/common';
import { TipAttributeDirectivesModule } from '../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from '../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';
import { LoginIdFindFormModule } from '../../../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { GridModule } from '../../../../../tipBasicComponents/grid/grid.module';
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
