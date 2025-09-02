import { NgModule  } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { CommonCalibrationQueryComponent } from "./commonCalibrationQuery.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { DxCheckBoxModule } from "devextreme-angular";
import { InspectionSkillLevelFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/inspectionSkillLevelFindForm/inspectionSkillLevelFindForm.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        DxCheckBoxModule,
        TipAttributeDirectivesModule,
        InspectionSkillLevelFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        CommonCalibrationQueryComponent
    ],
})
export class CommonCalibrationQueryModule {}
