import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { SpecInstTextButtonComponent } from "./spectInstTextButton.component";

@NgModule({
    imports :[
        BrowserModule
    ],
    declarations: [
        SpecInstTextButtonComponent
    ],
    exports: [SpecInstTextButtonComponent]
})
export class SpecInstTextButtonModule {}