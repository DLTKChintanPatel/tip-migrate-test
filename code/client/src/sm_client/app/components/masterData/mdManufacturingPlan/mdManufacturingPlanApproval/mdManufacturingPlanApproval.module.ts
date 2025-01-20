// // LINT_TAG 431E1FB8E8017EEC9BD4190AE9B8E7CB5654B29B1E2C6E3092ED77F1715A0836

'use strict';
import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular"; 
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { MdManufacturingPlanApprovalComponent } from "./mdManufacturingPlanApproval.component";
import { mdManufacturingPlanApprovalState } from "./mdManufacturingPlanApproval.state";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { OperationFindFormModule } from "../../../common/findFormAngular/operationFindForm/operationFindForm.module";
import { RouteCodeFindFormModule } from "../../../common/findFormAngular/routeCodeFindForm/routeCodeFindForm.module";
import { ReassigneeFindFormModule } from "../../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { DxCheckBoxModule, DxHtmlEditorModule } from "devextreme-angular";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";


@NgModule({
    imports: [
      CommonModule,
      FormsModule,
		TipTrimSpaceModule,
      GridModule,
      ReassigneeFindFormModule,
      DxCheckBoxModule,
      DxHtmlEditorModule,
      TipAttachmentBarModule,
      //child modules
      UIRouterModule.forChild({
        states: [
            mdManufacturingPlanApprovalState
        ]
      }),
    ],
    declarations: [MdManufacturingPlanApprovalComponent]
  })

class MdManufacturingPlanApprovalModule { }

export { MdManufacturingPlanApprovalModule };
