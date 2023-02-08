import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DmReleasedDocumentComponent } from "./dmReleasedDocument.component";
import { dmReleasedDocumentState } from "./dmReleasedDocument.state";
import { TipTreeListModule } from "../../../tipBasicComponents/tip-tree-list/tip-tree-list.module";
import { TipDownloadFileModule } from "../../../tipBasicComponents/tip-download-file/tip-download-file.module";
import { TipNodeViewModule } from "../../../tipBasicComponents/tip-node-view/tip-node-view.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipTreeListModule,
    TipDownloadFileModule,
    TipNodeViewModule,
    UIRouterModule.forChild({
      states: [
        dmReleasedDocumentState
      ]
    }),
  ],
  declarations: [DmReleasedDocumentComponent],
  entryComponents: []
})
class DmReleasedDocumentModule { }

export { DmReleasedDocumentModule };