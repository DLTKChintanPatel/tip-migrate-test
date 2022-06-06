import { NgModule } from "@angular/core";

import { BrowserModule } from '@angular/platform-browser';
import { CapitalizeDirective } from "./capitalize/capitalize.directive";
import { TipTrueFalseValueDirective } from "./tipTrueFalseValue/tipTrueFalseValue.directive";

@NgModule({
    imports: [
        BrowserModule
    ],
    declarations: [CapitalizeDirective, TipTrueFalseValueDirective],
    exports: [
        CapitalizeDirective,
        TipTrueFalseValueDirective
    ]
})
class TipAttributeDirectivesModule { }

export { TipAttributeDirectivesModule };