import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { SfeTestInspectCreateComponent } from "./sfeTestInspectCreate.component";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { NcWorkFlowHoldStatusPromptModule } from "../../../tipCommonComponents/nc-work-flow-hold-status-prompt/nc-work-flow-hold-status-prompt.module";
// MIGRATION: State files will be converted to Angular Router routes
// import { sfeTestInspectCreateState } from ...;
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [SfeTestInspectCreateComponent],
})

