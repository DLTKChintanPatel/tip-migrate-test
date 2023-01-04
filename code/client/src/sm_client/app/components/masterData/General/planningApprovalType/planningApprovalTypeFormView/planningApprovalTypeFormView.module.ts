import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { PlanningApprovalTypeFormViewState } from './planningApprovalTypeFormView.state';
import { PlanningApprovalTypeFormViewComponent } from './planningApprovalTypeFormView.component';
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { FormsModule } from "@angular/forms";
import { DevExtremeModule, DxCheckBoxModule, DxTemplateModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { CommonModule } from "@angular/common";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
    DevExtremeModule,
    DxCheckBoxModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        PlanningApprovalTypeFormViewState
      ]
    }),
  ],
  declarations: [PlanningApprovalTypeFormViewComponent]
})
class PlanningApprovalTypeFormViewModule { }

export { PlanningApprovalTypeFormViewModule };
