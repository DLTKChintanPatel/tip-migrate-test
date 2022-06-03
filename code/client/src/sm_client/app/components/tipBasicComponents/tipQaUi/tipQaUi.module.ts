import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from '@angular/platform-browser';
import { TipQaUiComponent } from "./tipQaUi.component";
import { TipQaUiLabelModule } from "./tipQaUiLabel/tipQaUiLabel.module";
import { ValidationSetupModule } from "./validationSetup/validationSetup.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        BrowserModule,
        TipQaUiLabelModule,
        TipAttributeDirectivesModule,
        ValidationSetupModule
    ],
    declarations: [TipQaUiComponent],
    exports: [
        TipQaUiComponent
    ]
})
class TipQaUiModule { }

export { TipQaUiModule };