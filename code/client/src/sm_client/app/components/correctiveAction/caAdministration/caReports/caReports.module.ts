import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed

import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { CareportsagingModule } from "./caReportsAging/caReportsAging.module";
import { CaResponsePendingModule } from "./caReportsCaResponsePending/caResponsePending.module";
import { CareportslateletterModule } from "./caReportsLateLetter/caReportsLateLetter.module";
import { CareportstoamrelationModule } from "./caReportsToAmRelation/caReportsToAmRelation.module";
import { CareportstochrelationModule } from "./caReportsToChRelation/caReportsToChRelation.module";
import { CareportshistoryModule } from "./caReportsHistory/caReportsHistory.module";
import { CareportstoncrelationModule } from "./caReportsToNcRelation/caReportsToNcRelation.module";
import { CareportslistingModule } from "./caReportsListing/caReportsListing.module";
// CaReportsParetoModule import removed - was an empty class, not a real NgModule

@NgModule({
    imports: [
        CommonModule,
        CareportshistoryModule,
        CareportstoncrelationModule,
        CareportslistingModule,
        FormsModule,
        CareportsagingModule,
        CareportslateletterModule,
        CareportstochrelationModule,
        CareportstoamrelationModule,
        CaResponsePendingModule,
        // CaReportsParetoModule removed - was an empty class, not a real NgModule
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    children: []
  }
])
    ],
})
class CaReportsModule { }

export { CaReportsModule };
