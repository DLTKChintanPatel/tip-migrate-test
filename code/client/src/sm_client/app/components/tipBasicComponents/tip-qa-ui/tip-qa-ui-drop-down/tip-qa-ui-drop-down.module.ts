import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { TipQaUiDropDownComponent  } from './tip-qa-ui-drop-down.component';

@NgModule({
    imports: [
        FormsModule,
        CommonModule
    ],
    declarations: [TipQaUiDropDownComponent],
    exports: [
        TipQaUiDropDownComponent
    ],
})
class TipQaUiDropDownModule { }

export { TipQaUiDropDownModule };