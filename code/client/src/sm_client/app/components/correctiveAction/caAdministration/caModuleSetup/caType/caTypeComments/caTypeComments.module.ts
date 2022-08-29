import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { caTypeCommentstState } from "./caTypeComments.state";
import { CaTypeComments } from "./caTypeComments.component";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAttachmentBarModule } from "../../../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DxHtmlEditorModule,
    TipAttachmentBarModule,
    UIRouterModule.forChild({
      states: [
        caTypeCommentstState
      ]
    }),
  ],
  declarations: [ CaTypeComments ],
  entryComponents: []
})
class CaTypeCommentsModule { }

export { CaTypeCommentsModule };
