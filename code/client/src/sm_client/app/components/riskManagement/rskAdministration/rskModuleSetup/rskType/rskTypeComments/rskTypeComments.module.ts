import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { RskTypeCommentsComponent } from "./rskTypeComments.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { rskTypeCommentsState } from ...;

@NgModule({
  imports: [
    DxHtmlEditorModule,
    TipAttachmentBarModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [ RskTypeCommentsComponent ],
})
class RskTypeCommentsModule { }

export { RskTypeCommentsModule };
