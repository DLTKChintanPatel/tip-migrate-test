import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

import { ApqTypeRelations } from './apqTypeRelations.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { ApqTypeRelApprovalGroupModule } from './apqTypeRelApprovalGroup/apqTypeRelApprovalGroup.module';
import { ApqTypeRelProcessReportModule } from './apqTypeRelProcessReport/apqTypeRelProcessReport.module';
import { ApqTypeRelTaskPlanTemplateModule } from './apqTypeRelTaskPlanTemplate/apqTypeRelTaskPlanTemplate.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        ApqTypeRelApprovalGroupModule,
        ApqTypeRelProcessReportModule,
        ApqTypeRelTaskPlanTemplateModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        ApqTypeRelations
    ],
})
class ApqTypeRelationsModule { }

export { ApqTypeRelationsModule };
