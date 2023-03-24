import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule } from "devextreme-angular";
import { SnParamsComments } from "./snParamsComments.component";
import { snParamsCommentsState } from "./snParamsComments.state";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      TipAttachmentBarModule,
      DxHtmlEditorModule,
      UIRouterModule.forChild({
        states: [
            snParamsCommentsState
        ]
      })
    ],
    declarations: [ SnParamsComments ],
  })
  class SnParamsCommentsModule { }
  
  export { SnParamsCommentsModule };
  