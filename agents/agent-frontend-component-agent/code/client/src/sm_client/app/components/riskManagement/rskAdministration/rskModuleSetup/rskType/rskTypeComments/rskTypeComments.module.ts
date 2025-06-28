import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { RskTypeCommentsComponent } from "./rskTypeComments.component";
import { rskTypeCommentsState } from "./rskTypeComments.state";

@NgModule({
  imports: [
    DxHtmlEditorModule,
    TipAttachmentBarModule,
    UIRouterModule.forChild({
      states: [ rskTypeCommentsState ],
    }),
  ],
  declarations: [ RskTypeCommentsComponent ],
})
class RskTypeCommentsModule { }

export { RskTypeCommentsModule };
