import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { DmSecondaryDocumentComponent } from './dmSecondaryDocument.component';
import { dmSecondaryDocumentState } from './dmSecondaryDocument.state';
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipDownloadFileModule,
    UIRouterModule.forChild({
      states: [
        dmSecondaryDocumentState
      ]
    }),
  ],
  declarations: [DmSecondaryDocumentComponent],
  entryComponents: []
})
class DmSecondaryDocumentModule { }

export { DmSecondaryDocumentModule };
