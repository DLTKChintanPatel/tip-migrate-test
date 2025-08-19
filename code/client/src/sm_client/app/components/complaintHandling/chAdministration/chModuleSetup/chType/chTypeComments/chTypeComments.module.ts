import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { ChTypeCommentsComponent } from "./chTypeComments.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { chTypeCommentsState } from ...;

@NgModule({
    imports: [
        CommonModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ChTypeCommentsComponent]
})

class ChTypeCommentsModule {  }

export { ChTypeCommentsModule };