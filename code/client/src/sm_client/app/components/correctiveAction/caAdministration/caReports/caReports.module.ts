import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { CaReportsActionPendingModule } from "./caReportsActionPending/caReportsActionPending.module";
import { CaReportsAgingModule } from "./caReportsAging/caReportsAging.module";
import { CaResponsePendingModule } from "./caReportsCaResponsePending/caResponsePending.module";
import { CaReportsLateLetterModule } from "./caReportsLateLetter/caReportsLateLetter.module";
import { CaReportsToAmRelationModule } from "./caReportsToAmRelation/caReportsToAmRelation.module";
import { CaReportsToChRelationModule } from "./caReportsToChRelation/caReportsToChRelation.module";
import { CaReportsHistoryModule } from "./caReportsHistory/caReportsHistory.module";
import { CaReportsToNcRelationModule } from "./caReportsToNcRelation/caReportsToNcRelation.module";
import { CaReportsListingModule } from "./caReportsListing/caReportsListing.module";
// CaReportsParetoModule import removed - was an empty class, not a real NgModule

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
        // CaReportsParetoModule removed - was an empty class, not a real NgModule
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./caReports').then(m => m.CaReportsActionPendingModule),
    children: []
  }
]),
        CaReports
    ],
})
class CaReportsModule { }

export { CaReportsModule };
