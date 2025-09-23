import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { TipPopupUiElements } from "./tip-popup-ui-elements.component";
import { DxHtmlEditorModule, DxTextAreaModule, DxTextBoxModule } from "devextreme-angular";
import { TipQaUiLabelModule } from "../tip-qa-ui/tip-qa-ui-label/tip-qa-ui-label.module";
import { TipDateFieldModule } from "../tip-date-field/tip-date-field.module";
import { BrowserModule } from "@angular/platform-browser";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { TipQaUiDropDownModule } from "../tip-qa-ui/tip-qa-ui-drop-down/tip-qa-ui-drop-down.module";
import { ValidationSetupModule } from "../tip-qa-ui/validation-setup/validation-setup.module";
import { GridModule } from "../grid/grid.module";
import { PersonnelIdFindFormModule } from "../../common/findFormAngular/personnelIdFindForm/personnelIdFindForm.module";
import { JobCodeFindFormModule } from "../../common/findFormAngular/jobCodeFindForm/jobCodeFindForm.module";

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        CommonModule,
        BrowserModule,
        DxHtmlEditorModule,
        DxTextAreaModule,
        TipQaUiLabelModule,
        TipDateFieldModule,
        TipAttributeDirectivesModule,
        TipQaUiDropDownModule,
        ValidationSetupModule,
        DxTextBoxModule,
        GridModule,
        PersonnelIdFindFormModule,
        JobCodeFindFormModule,
    ],
    declarations: [ TipPopupUiElements ],
    exports: [
        TipPopupUiElements
    ]
})

export class TipPopupUiElementsModule {};