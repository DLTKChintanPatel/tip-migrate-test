import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from '@angular/platform-browser';
import { TipQaUiComponent } from "./tip-qa-ui.component";
import { TipQaUiLabelModule } from "./tip-qa-ui-label/tip-qa-ui-label.module";
import { ValidationSetupModule } from "./validation-setup/validation-setup.module";
import { TipAttributeDirectivesModule } from "../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { DxCheckBoxModule } from 'devextreme-angular';
import { TipAttachmentBarModule } from "../tip-attachment-bar/tip-attachment-bar.module";
import { GridModule } from "../grid/grid.module";
import { TipDateFieldModule } from "../tip-date-field/tip-date-field.module";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        BrowserModule,
        TipQaUiLabelModule,
        TipAttributeDirectivesModule,
        ValidationSetupModule,
        DxCheckBoxModule,
        TipAttachmentBarModule,
        GridModule,
        TipDateFieldModule
    ],
    declarations: [TipQaUiComponent],
    exports: [
        TipQaUiComponent
    ]
})
class TipQaUiModule { }

export { TipQaUiModule };