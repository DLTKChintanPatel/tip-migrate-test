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

@NgModule({
  imports: [
    CommonModule,
    CaReportsActionPendingModule,
    FormsModule,
    CaReportsAgingModule,
    CaReportsLateLetterModule,
    CaReportsToChRelationModule,
    CaReportsToAmRelationModule,
    CaResponsePendingModule,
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
