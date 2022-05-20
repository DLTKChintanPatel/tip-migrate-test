import { NgModule } from "@angular/core";

import { BrowserModule } from '@angular/platform-browser';
import { CapitalizeDirective } from "./capitalize/capitalize.directive";

@NgModule({
    imports: [
        BrowserModule
    ],
    declarations: [CapitalizeDirective],
    exports: [
        CapitalizeDirective
    ]
})
class TipAttributeDirectivesModule { }

export { TipAttributeDirectivesModule };