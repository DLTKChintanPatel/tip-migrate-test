import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { TipQaUiLabelComponent } from "./tipQaUiLabel.component";

@NgModule({
    imports: [
        FormsModule,
        CommonModule
    ],
    declarations: [TipQaUiLabelComponent],
    exports: [
        TipQaUiLabelComponent
    ]
})
class TipQaUiLabelModule { }

export { TipQaUiLabelModule };