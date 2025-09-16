import { NgModule } from "@angular/core";

import { CommonModule } from "@angular/common";
import { CapitalizeDirective } from "./capitalize/capitalize.directive";
import { ToLowerCaseDirective } from "./toLowerCase/toLowerCase.directive";
import { TipTrueFalseValueDirective } from "./tipTrueFalseValue/tipTrueFalseValue.directive";
import { ValidateNumber } from "./validateNumber/validateNumber.directive";
import { MakeValidFloatingPointData } from "./makeValidFloatingPointData/makeValidFloatingPointData.directive";
import { NgInitDirective } from "./ngInit/ngInit.directive";
import { AlphabetOnlyDirective } from "./alphabetOnly/alphabetOnly.directive";
import { TrimCommaSeparatedDirective } from "./trimCommaSeparatedString/trimCommaSeparatedString.directive";

@NgModule({
    imports: [
        CommonModule
    ],
    declarations: [
        CapitalizeDirective, 
        TipTrueFalseValueDirective, 
        ToLowerCaseDirective,
        ValidateNumber,
        MakeValidFloatingPointData,
        NgInitDirective,
        AlphabetOnlyDirective,
        TrimCommaSeparatedDirective
    ],
    exports: [
        CapitalizeDirective,
        TipTrueFalseValueDirective,
        ToLowerCaseDirective,
        ValidateNumber,
        MakeValidFloatingPointData,
        NgInitDirective,
        AlphabetOnlyDirective,
        TrimCommaSeparatedDirective
    ]
})
class TipAttributeDirectivesModule { }

export { TipAttributeDirectivesModule };