import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";

import { TipInfoDrilldownComponent } from "./tipInfoDrilldownForm.component";

@NgModule({
    imports: [
        CommonModule,
        BrowserModule,
        FormsModule,
    ],
    declarations: [TipInfoDrilldownComponent],
    exports: [
        TipInfoDrilldownComponent
    ]
})
class TipInfoDrilldownModule { }

export { TipInfoDrilldownModule };