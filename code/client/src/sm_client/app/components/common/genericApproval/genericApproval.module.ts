import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { ReassigneeFindFormModule } from "../findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { GenericApprovalComponent } from "./genericApproval.component";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { DxHtmlEditorModule } from "devextreme-angular";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        ReassigneeFindFormModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        GridModule,
    ],
    declarations: [
        GenericApprovalComponent
    ],
    exports: [
        GenericApprovalComponent
    ]
})
class GenericApprovalModule { }

export { GenericApprovalModule };