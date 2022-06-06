import { NgModule } from "@angular/core";

import { BrowserModule } from '@angular/platform-browser';
import { CapitalizeDirective } from "./capitalize/capitalize.directive";
import { ToLowerCaseDirective } from "./toLowerCase/toLowerCase.directive";
import { TipTrueFalseValueDirective } from "./tipTrueFalseValue/tipTrueFalseValue.directive";

@NgModule({
    imports: [
        BrowserModule
    ],
    declarations: [
        CapitalizeDirective, 
        TipTrueFalseValueDirective, 
        ToLowerCaseDirective
    ],
    exports: [
        CapitalizeDirective,
        TipTrueFalseValueDirective,
        ToLowerCaseDirective
    ]
})
class TipAttributeDirectivesModule { }

export { TipAttributeDirectivesModule };