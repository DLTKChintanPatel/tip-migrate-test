import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { GtTypeComments } from "./gtTypeComments.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { gtTypeCommentsState } from ...;

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      TipAttachmentBarModule,
      DxHtmlEditorModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ GtTypeComments ],
  })
  class GtTypeCommentsModule { }
  
  export { GtTypeCommentsModule };
  