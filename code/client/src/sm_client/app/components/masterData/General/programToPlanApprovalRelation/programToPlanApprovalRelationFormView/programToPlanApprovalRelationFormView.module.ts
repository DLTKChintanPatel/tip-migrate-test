import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { CommonModule } from "@angular/common";
import { DxTextBoxModule } from "devextreme-angular";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { ProgramToPlanApprovalRelationFormView } from "./programToPlanApprovalRelationFormView.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { programToPlanApprovalRelationFormViewState } from ...;
import { LoginIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";

@NgModule({
  imports: [
    GridModule,
    CommonModule,
    DxTextBoxModule,
    LoginIdFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [ProgramToPlanApprovalRelationFormView]
})
class ProgramToPlanApprovalRelationFormViewModule { }

export { ProgramToPlanApprovalRelationFormViewModule };
