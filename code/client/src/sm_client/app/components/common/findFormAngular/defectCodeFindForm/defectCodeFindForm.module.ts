import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../findForm/findForm.module";
import { FindFormButtonRowModule } from "../findForm/findFormButtonRow/findFormButtonRow.module";
import { DefectCodeFindFormComponent } from "./defectCodeFindForm.component";
import { FindFormGridModule } from "../findForm/findFormGrid/findFormGrid.module";
import { CommonModule } from '@angular/common';
import { DxCheckBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        FindFormModule,
        BrowserModule,
        DxCheckBoxModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        TipAttributeDirectivesModule,
    ],
    declarations: [
        DefectCodeFindFormComponent
    ],
    exports: [
        DefectCodeFindFormComponent
    ]
})
class DefectCodeFindFormModule { }

export { DefectCodeFindFormModule };