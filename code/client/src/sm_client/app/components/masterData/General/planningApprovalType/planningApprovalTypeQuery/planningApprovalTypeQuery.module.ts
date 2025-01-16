import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { PlanningApprovalTypeQueryState } from './planningApprovalTypeQuery.state';
import { PlanningApprovalTypeQueryComponent } from './planningApprovalTypeQuery.component';
import { DxCheckBoxModule } from 'devextreme-angular';
import { FormsModule } from "@angular/forms";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { CommonModule } from "@angular/common";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    DxCheckBoxModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        PlanningApprovalTypeQueryState
      ]
    }),
  ],
  declarations: [PlanningApprovalTypeQueryComponent]
})
class PlanningApprovalTypeQueryModule { }

export { PlanningApprovalTypeQueryModule };
