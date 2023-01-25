import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { CmTypeCommentsComponent } from "./cmTypeComments.component";
import { cmTypeCommentsState } from "./cmTypeComments.state";

@NgModule({
  imports: [
    DxHtmlEditorModule,
    TipAttachmentBarModule,
    UIRouterModule.forChild({
      states: [
        cmTypeCommentsState
      ]
    }),
  ],
  declarations: [ CmTypeCommentsComponent ],
})
class CmTypeCommentsModule { }

export { CmTypeCommentsModule };
