import { CommonModule } from "@angular/common";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { RouterModule } from "@angular/router";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { SfeTestInspectCreateComponent } from "./sfeTestInspectCreate.component";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { NcUworkUflowUholdUstatusUpromptModule } from "../../../tipCommonComponents/nc-work-flow-hold-status-prompt/nc-work-flow-hold-status-prompt.module";
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";

import { DxCheckBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
// MIGRATION: UI-Router removed

// MIGRATION: Replacing UI-Router with Angular Router
// 
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        BrowserModule,
        GridModule,
        TipAttachmentBarModule,
        NcUworkUflowUholdUstatusUpromptModule,
        TipDownloadFileModule,
        TipAttributeDirectivesModule,
        DxCheckBoxModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([]),
        SfeTestInspectCreateComponent
    ],
})
export class SfeTestInspectCreateModule {}

