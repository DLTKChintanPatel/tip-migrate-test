import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { CritRecMeasurementPopUp } from "./critRecMeasurementsPopUp.component";


@NgModule({
    imports: [
        BrowserModule,
        FormsModule
    ],
    declarations: [
        CritRecMeasurementPopUp
    ],
    exports: [
        CritRecMeasurementPopUp
    ]
})
class CritRecMeasurementPopUpModule { }

export { CritRecMeasurementPopUpModule };
