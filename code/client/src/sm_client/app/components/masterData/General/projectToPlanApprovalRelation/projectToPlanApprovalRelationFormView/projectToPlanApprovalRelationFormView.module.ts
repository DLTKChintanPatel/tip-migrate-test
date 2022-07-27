import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { projectToPlanApprovalRelationFormViewState } from './projectToPlanApprovalRelationFormView.state';
import { ProjectToPlanApprovalRelationFormView } from './projectToPlanApprovalRelationFormView.component';
import {GenericCodeMaintenanceFormViewModule} from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { DxTextBoxModule } from 'devextreme-angular';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { CommonModule } from '@angular/common';

@NgModule({
  imports: [
    FormsModule,
    GenericCodeMaintenanceFormViewModule,
    DxTextBoxModule,
    GridModule,
    LoginIdFindFormModule,
    CommonModule,
    UIRouterModule.forChild({
      states: [
        projectToPlanApprovalRelationFormViewState
      ]
    }),
  ],
  declarations: [ProjectToPlanApprovalRelationFormView]
})
class ProjectToPlanApprovalRelationFormViewModule { }

export { ProjectToPlanApprovalRelationFormViewModule };
