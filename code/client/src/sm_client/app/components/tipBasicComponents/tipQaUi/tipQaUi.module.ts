import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from '@angular/platform-browser';
import { TipQaUiComponent } from "./tipQaUi.component";
import { TipQaUiLabelModule } from "./tipQaUiLabel/tipQaUiLabel.module";
import { ValidationSetupModule } from "./validationSetup/validationSetup.module";
import { TipAttributeDirectivesModule } from "../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { DxCheckBoxModule } from 'devextreme-angular';
import { TipAttachmentBarModule } from "../tip-attachment-bar/tip-attachment-bar.module";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        BrowserModule,
        TipQaUiLabelModule,
        TipAttributeDirectivesModule,
        ValidationSetupModule,
        DxCheckBoxModule,
        TipAttachmentBarModule
    ],
    declarations: [TipQaUiComponent],
    exports: [
        TipQaUiComponent
    ]
})
class TipQaUiModule { }

export { TipQaUiModule };