import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { UIRouterModule } from "@uirouter/angular";
import { CommonCalibrationQueryComponent } from "./commonCalibrationQuery.component";
import { commonCalibrationQueryState } from "./commonCalibrationQuery.state";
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
    UIRouterModule.forChild({
      states: [commonCalibrationQueryState]
    }),
  ],
  declarations: [CommonCalibrationQueryComponent]
})
export class CommonCalibrationQueryModule {}
