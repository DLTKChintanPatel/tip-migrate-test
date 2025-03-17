import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { PlanningApprovalTypeFormViewState } from './planningApprovalTypeFormView.state';
import { PlanningApprovalTypeFormViewComponent } from './planningApprovalTypeFormView.component';
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { FormsModule } from "@angular/forms";
import { DevExtremeModule, DxCheckBoxModule, DxTemplateModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { CommonModule } from "@angular/common";
import { ReassigneeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { NotificationTemplateFindFormModule } from "src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    GridModule,
    DevExtremeModule,
    DxCheckBoxModule,
    TipAttributeDirectivesModule,
    ReassigneeFindFormModule,
    NotificationTemplateFindFormModule,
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
