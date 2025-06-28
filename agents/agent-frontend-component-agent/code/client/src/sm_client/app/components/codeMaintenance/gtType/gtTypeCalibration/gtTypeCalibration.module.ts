import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GtTypeCalibration } from "./gtTypeCalibration.component";
import { gtTypeCalibrationState } from "./gtTypeCalibration.state";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
		TipTrimSpaceModule,
      TipAttributeDirectivesModule,
      UIRouterModule.forChild({
        states: [
            gtTypeCalibrationState
        ]
      })
    ],
    declarations: [ GtTypeCalibration ],
  })
  class GtTypeCalibrationModule { }
  
  export { GtTypeCalibrationModule };