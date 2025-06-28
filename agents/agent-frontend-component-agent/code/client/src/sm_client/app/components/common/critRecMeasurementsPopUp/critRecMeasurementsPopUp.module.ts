import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { TipCritRecMeasurementPopUpComponent } from "./critRecMeasurementsPopUp.component";




@NgModule({
    imports: [
        BrowserModule,
        FormsModule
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
