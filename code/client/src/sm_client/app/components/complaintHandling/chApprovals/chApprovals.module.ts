import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule } from "devextreme-angular";
import { ReassigneeFindFormModule } from "../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { ChApprovalsComponent } from "./chApprovals.component";
import { chApprovalsState } from "./chApprovals.state";

@NgModule ({
    imports: [
        CommonModule,
        GridModule,
        FormsModule,
        DxHtmlEditorModule,
        TipAttachmentBarModule,
        ReassigneeFindFormModule,
        UIRouterModule.forChild({
            states: [
                chApprovalsState
            ],
        }),
    ],
    declarations: [ChApprovalsComponent]
})

class ChApprovalsModule {  }
export { ChApprovalsModule };