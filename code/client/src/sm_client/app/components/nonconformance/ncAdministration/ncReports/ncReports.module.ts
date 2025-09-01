import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";
import { NcNcToCaRelationModule } from "./ncNcToCaRelation/ncNcToCaRelation.module";
import { NcNcToChRelationModule } from "./ncNcToChRelation/ncNcToChRelation.module";
import { NcReports }  from './ncReports.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./ncDailyActivityLogModule').then(m => m.NcNcToCaRelationModule),
    children: []
  }
]),
        NcReports
    ],
})
class NcReportsModule { }

export { NcReportsModule };
