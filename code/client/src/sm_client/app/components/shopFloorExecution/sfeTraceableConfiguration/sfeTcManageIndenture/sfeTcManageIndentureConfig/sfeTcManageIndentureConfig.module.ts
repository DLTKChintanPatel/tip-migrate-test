import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
// MIGRATION: State files will be converted to Angular Router routes
// import { sfeTcManageIndentureConfigState } from ...;
import {TipAttachmentBarModule} from "../../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import {TipQaUiModule} from "../../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        TipAttachmentBarModule,
        TipQaUiModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
})
