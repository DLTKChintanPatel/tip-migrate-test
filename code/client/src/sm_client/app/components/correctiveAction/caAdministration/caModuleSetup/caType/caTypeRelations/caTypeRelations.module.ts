import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { CatyperelapprovalgroupModule } from "./caTypeRelApprovalGroup/caTypeRelApprovalGroup.module";
import { CatyperelcategorycodeModule } from "./caTypeRelCategoryCode/caTypeRelCategoryCode.module";
import { CatyperelcausecodeModule } from "./caTypeRelCauseCode/caTypeRelCauseCode.module";
import { CatyperelcorrectiveactionModule } from "./caTypeRelCorrectiveAction/caTypeRelCorrectiveAction.module";
import { CatypereldefectlocationModule } from "./caTypeRelDefectLocation/caTypeRelDefectLocation.module";
import { CatyperelfactorycodeModule } from "./caTypeRelFactoryCode/caTypeRelFactoryCode.module";
import { CatyperelprocesscodeModule } from "./caTypeRelProcessCode/caTypeRelProcessCode.module";
import { CatyperelreporttypeModule } from "./caTypeRelReportType/caTypeRelReportType.module";
import { CatyperelstandardtextModule } from "./caTypeRelStandardText/caTypeRelStandardText.module";
// CaTypeRelTaskPlanTemplateModule import removed - was bogus empty class from component file

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        CatyperelapprovalgroupModule,
        CatyperelcategorycodeModule,
        CatyperelcausecodeModule,
        CatyperelcorrectiveactionModule,
        CatypereldefectlocationModule,
        CatyperelfactorycodeModule,
        CatyperelprocesscodeModule,
        CatyperelstandardtextModule,
        // CaTypeRelTaskPlanTemplateModule removed - was bogus empty class, not real NgModule
        CatyperelreporttypeModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
  }
])
    ],
})
export class CatyperelationsModule {}