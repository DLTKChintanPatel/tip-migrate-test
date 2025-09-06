import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { GtProcess }  from './gtProcess.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { FormsModule } from "@angular/forms";
import { TipEmailReportModule } from "src/sm_client/app/components/tipBasicComponents/tip-email-report/tip-email-report.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";
import { GtprocessidentModule } from "./gtProcessIdent/gtProcessIdent.module";
import { GtprocesstoolcriteriaModule } from "./gtProcessToolCriteria/gtProcessToolCriteria.module";
import { GtprocesspmresultModule } from "./gtProcessPmResult/gtProcessPmResult.module";
import { GtProcessListModule } from "./gtProcessList/gtProcessList.module";
import { GtProcessCaliResultsModule } from "./gtResults/gtProcessCaliResults/gtProcessCaliResults.module";
import { GtProcessPmResultsModule } from './gtResults/gtProcessPmResults/gtProcessPmResults.module';

@NgModule({
    imports: [
        FormsModule,
        TipTrimSpaceModule,
        CommonModule,
        TipEmailReportModule,
        GridModule,
        TipDownloadFileModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        GtprocessidentModule, GtprocesstoolcriteriaModule,
        GtprocesspmresultModule,
        GtProcessListModule,
        GtProcessCaliResultsModule,
        GtProcessPmResultsModule,
        GtProcess
    ],
})
class GtProcessModule { }

export { GtProcessModule };
