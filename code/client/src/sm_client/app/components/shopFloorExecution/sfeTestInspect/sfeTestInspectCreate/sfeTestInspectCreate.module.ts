import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { SfeTestInspectCreateComponent } from "./sfeTestInspectCreate.component";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { NcWorkFlowHoldStatusPromptModule } from "../../../tipCommonComponents/nc-work-flow-hold-status-prompt/nc-work-flow-hold-status-prompt.module";
import { sfeTestInspectCreateState } from "./sfeTestInspectCreate.state";
import { TipDownloadFileModule } from "../../../tipBasicComponents/tip-download-file/tip-download-file.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { DxCheckBoxModule } from "devextreme-angular";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        BrowserModule,
        GridModule,
        TipAttachmentBarModule,
        NcWorkFlowHoldStatusPromptModule,
        TipDownloadFileModule,
        TipAttributeDirectivesModule,
        DxCheckBoxModule,
        UIRouterModule.forChild({
            states: [
                sfeTestInspectCreateState
            ]
          }),
    ],
    declarations: [SfeTestInspectCreateComponent],
})

export class SfeTestInspectCreateModule {};