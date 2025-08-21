import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { CommonModule } from "@angular/common";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GageRRAnalysis } from "./gageRRAnalysis.component";
import { GageRRSummaryModule } from "./gageRRSummary/gageRRSummary.module";
import { GageRRAppraiserModule } from './gageRRAppraiser/gageRRAppraiser.module';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        GageRRSummaryModule,
        GageRRAppraiserModule
    ],
    declarations: [ GageRRAnalysis ],
})

export class GageRRAnalysisModule {};