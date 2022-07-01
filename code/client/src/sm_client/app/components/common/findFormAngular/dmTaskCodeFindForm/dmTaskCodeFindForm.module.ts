import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../findForm/findForm.module";
import { FindFormButtonRowModule } from "../findForm/findFormButtonRow/findFormButtonRow.module";
import { FindFormGridModule } from "../findForm/findFormGrid/findFormGrid.module";
import { TipAttributeDirectivesModule } from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { DmTaskCodeFindFormComponent } from "./dmTaskCodeFindForm.component";
import { CommonModule } from "@angular/common";
import { DxCheckBoxModule } from 'devextreme-angular';
import { FindFormTextAttachmentModule } from "../findForm/findFormTextAttachment/findFormTextAttachment.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        FindFormModule,
        BrowserModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        FindFormTextAttachmentModule,
        TipAttributeDirectivesModule,
        DxCheckBoxModule,
    ],
    declarations: [
        DmTaskCodeFindFormComponent
    ],
    exports: [
        DmTaskCodeFindFormComponent
    ]
})
class DmTaskCodeFindFormModule { }

export { DmTaskCodeFindFormModule };