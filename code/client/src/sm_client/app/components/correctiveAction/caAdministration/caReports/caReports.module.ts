import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { CaReports }  from './caReports.component';
import { caReportsState } from './caReports.state';
import { CaReportsActionPendingModule } from "./caReportsActionPending/caReportsActionPending.module";
import { CaReportsAgingModule } from "./caReportsAging/caReportsAging.module";
import { CaResponsePendingModule } from "./caReportsCaResponsePending/caResponsePending.module";
import { CaReportsLateLetterModule } from "./caReportsLateLetter/caReportsLateLetter.module";
import { CaReportsToAmRelationModule } from "./caReportsToAmRelation/caReportsToAmRelation.module";
import { CaReportsToChRelationModule } from "./caReportsToChRelation/caReportsToChRelation.module";
import { CaReportsHistoryModule } from "./caReportsHistory/caReportsHistory.module";
import { CaReportsToNcRelationModule } from "./caReportsToNcRelation/caReportsToNcRelation.module";
import { CaReportsListingModule } from "./caReportsListing/caReportsListing.module";
import { CaReportsParetoModule } from "./caReportsPareto/caReportsPareto.module";

@NgModule({
  imports: [
    CommonModule,
    CaReportsActionPendingModule,
    CaReportsHistoryModule,
    CaReportsToNcRelationModule,
    CaReportsListingModule,
    FormsModule,
    CaReportsAgingModule,
    CaReportsLateLetterModule,
    CaReportsToChRelationModule,
    CaReportsToAmRelationModule,
    CaResponsePendingModule,
    CaReportsParetoModule,
    UIRouterModule.forChild({
      states: [
        caReportsState
      ]
    })
  ],
  declarations: [ CaReports ],
  entryComponents: []
})
class CaReportsModule { }

export { CaReportsModule };
