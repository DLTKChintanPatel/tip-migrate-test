import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { TipCritRecMeasurementPopUpComponent  } from './critRecMeasurementsPopUp.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipCritRecMeasurementPopUpComponent
    ],
    exports: [
        TipCritRecMeasurementPopUpComponent
    ],
})
class CritRecMeasurementPopUpModule { }

export { CritRecMeasurementPopUpModule };
