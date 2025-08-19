import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { DmSecondaryDocumentComponent } from './dmSecondaryDocument.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { dmSecondaryDocumentState } from ...;
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipDownloadFileModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [DmSecondaryDocumentComponent],
  
})
class DmSecondaryDocumentModule { }

export { DmSecondaryDocumentModule };
