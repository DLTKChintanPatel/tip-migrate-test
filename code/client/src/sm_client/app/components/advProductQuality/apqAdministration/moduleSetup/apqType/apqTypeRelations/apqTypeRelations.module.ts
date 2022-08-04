import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { ApqTypeRelations } from './apqTypeRelations.component';
import { apqTypeRelationsState } from './apqTypeRelations.state';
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
    UIRouterModule.forChild({
      states: [
        apqTypeRelationsState
      ]
    }),
  ],
  declarations: [ApqTypeRelations],
  entryComponents: []
})
class ApqTypeRelationsModule { }

export { ApqTypeRelationsModule };
