import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { motdDetailState } from "./motdDetail.state";
import { MotdDetail } from "./motdDetail.component";
import { FormsModule } from "@angular/forms";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { DxCheckBoxModule, DxHtmlEditorModule } from "devextreme-angular";
import { MotdPopUpModule } from "../motdPopUp/motdPopUp.module";


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttachmentBarModule,
        DxCheckBoxModule,
        MotdPopUpModule,
        DxHtmlEditorModule,
        UIRouterModule.forChild({
            states: [
                motdDetailState
            ]
        })
    ],
    declarations: [ MotdDetail ]
})

export class MotdDetailModule {};