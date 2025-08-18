import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { CommonCalibrationQueryComponent } from "./commonCalibrationQuery.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { commonCalibrationQueryState } from ...;
import { DxCheckBoxModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { InspectionSkillLevelFindFormModule } from "../../../common/findFormAngular/inspectionSkillLevelFindForm/inspectionSkillLevelFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    DxCheckBoxModule,
    TipAttributeDirectivesModule,
    InspectionSkillLevelFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [CommonCalibrationQueryComponent]
})
export class CommonCalibrationQueryModule {}
