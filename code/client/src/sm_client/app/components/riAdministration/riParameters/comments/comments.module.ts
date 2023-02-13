import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { commentsState } from './comments.state';
import { Comments } from './comments.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipZoomMemoFormModule } from "../../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { DxHtmlEditorModule } from "devextreme-angular";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    DxHtmlEditorModule,
    TipAttachmentBarModule,
    TipZoomMemoFormModule,
    UIRouterModule.forChild({
      states: [
        commentsState
      ]
    }),
  ],
  declarations: [Comments]
})
class CommentsModule { }

export { CommentsModule };
