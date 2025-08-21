import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { TipQaUiCheckBoxComponent } from "./tip-qa-ui-check-box.component";
import { DxCheckBoxModule } from 'devextreme-angular';

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        DxCheckBoxModule
    ],
    declarations: [TipQaUiCheckBoxComponent],
    exports: [
        TipQaUiCheckBoxComponent
    ],
})
class TipQaUiCheckBoxModule { }

export { TipQaUiCheckBoxModule };