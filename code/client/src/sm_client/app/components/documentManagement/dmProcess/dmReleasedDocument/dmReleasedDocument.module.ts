import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DmReleasedDocumentComponent } from "./dmReleasedDocument.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { dmReleasedDocumentState } from ...;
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [DmReleasedDocumentComponent],
  
})
class DmReleasedDocumentModule { }

export { DmReleasedDocumentModule };