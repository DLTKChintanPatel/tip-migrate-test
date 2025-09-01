import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";

// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipDownloadFileModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./dmSecondaryDocument.component').then(m => m., )
  }
]),
        DmSecondaryDocumentComponent
    ],
})
export class DmSecondaryDocumentModule {}
