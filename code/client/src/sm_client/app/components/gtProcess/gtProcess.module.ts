import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GtProcess }  from './gtProcess.component';
import { gtProcessState } from './gtProcess.state';
import { FormsModule } from "@angular/forms";
import { TipEmailReportModule } from "../tipBasicComponents/tip-email-report/tip-email-report.module";
import { GridModule } from "../tipBasicComponents/grid/grid.module";
import { TipDownloadFileModule } from "../tipBasicComponents/tip-download-file/tip-download-file.module";
import { TipNavigationBarModule } from "../tipBasicComponents/tip-nav-bar/tip-nav-bar.module";
import { GtProcessIdentModule } from "./gtProcessIdent/gtProcessIdent.module";
import { GtProcessToolCriteriaModule } from "./gtProcessToolCriteria/gtProcessToolCriteria.module";
import { GtProcessPmResultModule } from "./gtProcessPmResult/gtProcessPmResult.module";
import { GtProcessListModule } from "./gtProcessList/gtProcessList.module";
import { GtProcessCaliResultsModule } from "./gtResults/gtProcessCaliResults/gtProcessCaliResults.module";
import { GtProcessPmResultsModule } from "./gtResults/gtProcessPmResults/gtProcessPmResults.module";

@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
    CommonModule,
    TipEmailReportModule,
    GridModule,
    TipDownloadFileModule,
    TipNavigationBarModule,
    UIRouterModule.forChild({
      states: [
        gtProcessState
      ]
    }),
    GtProcessIdentModule,
    GtProcessToolCriteriaModule,
    GtProcessPmResultModule,
    GtProcessListModule,
    GtProcessCaliResultsModule,
    GtProcessPmResultsModule,
  ],
  declarations: [ GtProcess ],
  
})
class GtProcessModule { }

export { GtProcessModule };
