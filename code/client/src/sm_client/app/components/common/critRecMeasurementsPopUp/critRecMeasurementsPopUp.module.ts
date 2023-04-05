import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { TipCritRecMeasurementPopUpComponent } from "./critRecMeasurementsPopUp.component";




@NgModule({
    imports: [
        BrowserModule,
        FormsModule
    ],
    declarations: [
        TipCritRecMeasurementPopUpComponent
    ],
    exports: [
        TipCritRecMeasurementPopUpComponent
    ]
})
class CritRecMeasurementPopUpModule { }

export { CritRecMeasurementPopUpModule };
