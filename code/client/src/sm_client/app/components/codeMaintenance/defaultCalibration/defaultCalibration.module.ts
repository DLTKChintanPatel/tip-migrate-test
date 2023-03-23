import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DefaultCalibration }  from './defaultCalibration.component';
import { defaultCalibrationState } from './defaultCalibration.state';
import { DefaultCalibrationDetailModule } from "./defaultCalibrationDetail/defaultCalibrationDetail.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        defaultCalibrationState
      ]
    }),
    DefaultCalibrationDetailModule
  ],
  declarations: [ DefaultCalibration ],
  entryComponents: []
})
class DefaultCalibrationModule { }

export { DefaultCalibrationModule };
