import { NgModule } from "@angular/core";

import { BrowserModule } from '@angular/platform-browser';
import { CapitalizeDirective } from "./capitalize/capitalize.directive";
import { TrueFalseValueDirective } from "./trueFalseValue/trueFalseValue.directive";

@NgModule({
    imports: [
        BrowserModule
    ],
    declarations: [CapitalizeDirective, TrueFalseValueDirective],
    exports: [
        CapitalizeDirective,
        TrueFalseValueDirective
    ]
})
class TipAttributeDirectivesModule { }

export { TipAttributeDirectivesModule };