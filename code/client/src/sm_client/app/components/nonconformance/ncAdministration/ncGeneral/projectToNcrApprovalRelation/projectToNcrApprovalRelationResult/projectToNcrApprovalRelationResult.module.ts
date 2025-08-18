import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { CommonModule } from '@angular/common';
import { DxTextBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
// MIGRATION: State files will be converted to Angular Router routes
// import { projectToNcrApprovalRelationResultState } from ...;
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [ProjectToNcrApprovalRelationResult]
})
class ProjectToNcrApprovalRelationResultModule { }

export { ProjectToNcrApprovalRelationResultModule };
