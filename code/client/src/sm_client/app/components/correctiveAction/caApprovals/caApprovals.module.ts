import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule } from "devextreme-angular";
import { ReassigneeFindFormModule } from "../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { CaApprovalsComponent } from "./caApprovals.component";
import { CaApprovalsState } from "./caApprovals.state";


@NgModule({
    imports: [
        CommonModule,
        GridModule,
        FormsModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        ReassigneeFindFormModule,
        UIRouterModule.forChild({
          states: [
            CaApprovalsState
          ]
        }),
    ],
    declarations: [
        CaApprovalsComponent
    ],
    exports: [
        CaApprovalsComponent
    ]
})
export class CaApprovalsModule {}