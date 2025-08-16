import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from '@angular/common';
import { DxTextBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from '../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from '../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';
import { LoginIdFindFormModule } from '../../../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { GridModule } from '../../../../../tipBasicComponents/grid/grid.module';
import { projectToNcrApprovalRelationResultState } from './projectToNcrApprovalRelationResult.state';
import { ProjectToNcrApprovalRelationResult } from './projectToNcrApprovalRelationResult.component';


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
        projectToNcrApprovalRelationResultState
      ]
    }),
  ],
  declarations: [ProjectToNcrApprovalRelationResult]
})
class ProjectToNcrApprovalRelationResultModule { }

export { ProjectToNcrApprovalRelationResultModule };
