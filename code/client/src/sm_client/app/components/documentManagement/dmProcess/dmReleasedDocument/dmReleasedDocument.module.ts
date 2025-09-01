import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { TipTreeListModule } from "src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.module";
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";
import { TipNodeViewModule } from "src/sm_client/app/components/tipBasicComponents/tip-node-view/tip-node-view.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTreeListModule,
        TipDownloadFileModule,
        TipNodeViewModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./dmReleasedDocument.component').then(m => m., )
  }
]),
        DmReleasedDocumentComponent
    ],
})
export class DmReleasedDocumentModule {}