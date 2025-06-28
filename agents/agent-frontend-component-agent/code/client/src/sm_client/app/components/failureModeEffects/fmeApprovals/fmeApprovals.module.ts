import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule, DxTextBoxModule } from "devextreme-angular";
import { ReassigneeFindFormModule } from "../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { FmeApprovalsComponent } from "./fmeApprovals.component";
import { fmeApprovalsState } from "./fmeApprovals.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        GridModule,
        TipInfoDrilldownModule,
        ReassigneeFindFormModule,
        DxHtmlEditorModule,
        DxTextBoxModule,
        TipAttachmentBarModule,
        UIRouterModule.forChild({
          states: [
            fmeApprovalsState
          ]
        }),
    ],
    declarations: [
        FmeApprovalsComponent
    ],
    exports: [
        FmeApprovalsComponent
    ]
})
export class FmeApprovalsModule {}