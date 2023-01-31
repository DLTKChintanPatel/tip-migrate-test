import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { ChTypeCommentsComponent } from "./chTypeComments.component";
import { chTypeCommentsState } from "./chTypeComments.state";

@NgModule({
    imports: [
        CommonModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        UIRouterModule.forChild({
            states: [
                chTypeCommentsState
            ],
        }),
    ],
    declarations: [ChTypeCommentsComponent]
})

class ChTypeCommentsModule {  }

export { ChTypeCommentsModule };