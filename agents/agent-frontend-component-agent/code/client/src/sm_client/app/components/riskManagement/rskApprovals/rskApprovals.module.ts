import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule } from "devextreme-angular";
import { ReassigneeFindFormModule } from "../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { RskApprovalsComponent } from "./rskApprovals.component";
import { rskApprovalsState } from "./rskApprovals.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        GridModule,
        TipInfoDrilldownModule,
        ReassigneeFindFormModule,
        DxHtmlEditorModule,
        TipAttachmentBarModule,
        UIRouterModule.forChild({
          states: [ rskApprovalsState ]
        }),
    ],
    declarations: [ RskApprovalsComponent ],
    exports: []
})
export class RskApprovalsModule {}