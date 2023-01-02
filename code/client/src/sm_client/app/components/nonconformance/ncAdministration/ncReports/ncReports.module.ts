import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipDownloadFileModule } from "../../../tipBasicComponents/tip-download-file/tip-download-file.module";
import { NcDailyActivityLogModule } from "./ncDailyActivityLog/ncDailyActivityLog.module";
import { NcNcToCaRelationModule } from "./ncNcToCaRelation/ncNcToCaRelation.module";
import { NcNcToChRelationModule } from "./ncNcToChRelation/ncNcToChRelation.module";
import { NcReports }  from './ncReports.component';
import { ncReportsState } from './ncReports.state';
import { NcReportsAgingModule } from "./ncReportsAging/ncReportsAging.module";
import { NcReportsHistoryModule } from "./ncReportsHistory/ncReportsHistory.module";
import { NcReportsListingModule } from "./ncReportsListing/ncReportsListing.module";
import { NcReportsParetoModule } from "./ncReportsPareto/ncReportsPareto.module";
import { NcWorkOrderSpecificRouterModule } from "./ncWorkOrderSpecificRouter/ncWorkOrderSpecificRouter.module";

@NgModule({
  imports: [
    NcReportsListingModule,
    TipDownloadFileModule,
    NcWorkOrderSpecificRouterModule,
    NcNcToCaRelationModule,
    NcNcToChRelationModule,
    NcReportsParetoModule,
    NcReportsHistoryModule,
    NcReportsAgingModule,
    NcDailyActivityLogModule,
    FormsModule,
    CommonModule,
    UIRouterModule.forChild({
      states: [
        ncReportsState
      ]
    }),
  ],
  declarations: [ NcReports ],
  entryComponents: []
})
class NcReportsModule { }

export { NcReportsModule };
