import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed

import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";
import { NcReports }  from './ncReports.component';
// MIGRATION: State files will be converted to Angular Router routes
//
// MIGRATION: State import disabled

@NgModule({
    imports: [
        TipDownloadFileModule,
        FormsModule,
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    children: []
  }
]),
        NcReports
    ],
})
class NcReportsModule { }

export { NcReportsModule };
