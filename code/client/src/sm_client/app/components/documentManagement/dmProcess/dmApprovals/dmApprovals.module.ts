import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule } from "devextreme-angular";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { DmApprovals } from "./dmApprovals.component";
import { dmApprovalsState } from "./dmApprovals.state";
import { FormsModule } from "@angular/forms";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
		TipTrimSpaceModule,
      GridModule,
      TipAttachmentBarModule,
      DxHtmlEditorModule,
      UIRouterModule.forChild({
        states: [
          dmApprovalsState
        ]
      }),
    ],
    declarations: [ DmApprovals ],
  })
export class DmApprovalsModule { }