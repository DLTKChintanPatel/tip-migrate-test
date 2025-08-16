import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";

import { TipCritRecMeasurementPopUpComponent } from "./critRecMeasurementsPopUp.component";




@NgModule({
    imports: [FormsModule
    ,
		TipTrimSpaceModule],
    declarations: [
        TipCritRecMeasurementPopUpComponent
    ],
    exports: [
        TipCritRecMeasurementPopUpComponent
    ]
})
class CritRecMeasurementPopUpModule { }

export { CritRecMeasurementPopUpModule };
