import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { motdDetailState } from "./motdDetail.state";
import { MotdDetail } from "./motdDetail.component";
import { FormsModule } from "@angular/forms";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { DxCheckBoxModule, DxHtmlEditorModule } from "devextreme-angular";
import { MotdPopUpModule } from "../motdPopUp/motdPopUp.module";
import { TipDateFieldModule } from "../../../../../tipBasicComponents/tip-date-field/tip-date-field.module";


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        TipAttachmentBarModule,
        DxCheckBoxModule,
        MotdPopUpModule,
        DxHtmlEditorModule,
        TipDateFieldModule,
        UIRouterModule.forChild({
            states: [
                motdDetailState
            ]
        })
    ],
    declarations: [ MotdDetail ]
})

export class MotdDetailModule {};