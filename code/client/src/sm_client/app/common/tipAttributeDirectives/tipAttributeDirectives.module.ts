import { NgModule } from "@angular/core";

import { BrowserModule } from '@angular/platform-browser';
import { CapitalizeDirective } from "./capitalize/capitalize.directive";
import { ToLowerCaseDirective } from "./toLowerCase/toLowerCase.directive";
import { TipTrueFalseValueDirective } from "./tipTrueFalseValue/tipTrueFalseValue.directive";
import { ValidateNumber } from "./validateNumber/validateNumber.directive";
import { MakeValidFloatingPointData } from "./makeValidFloatingPointData/makeValidFloatingPointData.directive";
import { NgInitDirective } from "./ngInit/ngInit.directive";

@NgModule({
    imports: [
        BrowserModule
    ],
    declarations: [
        CapitalizeDirective, 
        TipTrueFalseValueDirective, 
        ToLowerCaseDirective,
        ValidateNumber,
        MakeValidFloatingPointData,
        NgInitDirective,
    ],
    exports: [
        CapitalizeDirective,
        TipTrueFalseValueDirective,
        ToLowerCaseDirective,
        ValidateNumber,
        MakeValidFloatingPointData,
        NgInitDirective
    ]
})
class TipAttributeDirectivesModule { }

export { TipAttributeDirectivesModule };