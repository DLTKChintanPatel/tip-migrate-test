import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from "@angular/common";
import { DxTextBoxModule } from "devextreme-angular";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { ProgramToPlanApprovalRelationFormView } from "./programToPlanApprovalRelationFormView.component";
import { programToPlanApprovalRelationFormViewState } from "./programToPlanApprovalRelationFormView.state";
import { LoginIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";

@NgModule({
  imports: [
    GridModule,
    CommonModule,
    DxTextBoxModule,
    LoginIdFindFormModule,
    UIRouterModule.forChild({
      states: [
        programToPlanApprovalRelationFormViewState
      ]
    }),
  ],
  declarations: [ProgramToPlanApprovalRelationFormView]
})
class ProgramToPlanApprovalRelationFormViewModule { }

export { ProgramToPlanApprovalRelationFormViewModule };
