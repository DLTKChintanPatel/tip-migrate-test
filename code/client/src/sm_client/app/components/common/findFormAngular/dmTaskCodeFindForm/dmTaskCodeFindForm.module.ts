import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { FindFormGridModule } from "../genericFindForm/findFormGrid/findFormGrid.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { DmTaskCodeFindFormComponent } from "./dmTaskCodeFindForm.component";
import { CommonModule } from "@angular/common";
import { DxCheckBoxModule } from 'devextreme-angular';
import { FindFormTextAttachmentModule } from '../genericFindForm/findFormTextAttachment/findFormTextAttachment.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        FindFormModule,
        BrowserModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        FindFormTextAttachmentModule,
        TipAttributeDirectivesModule,
        DxCheckBoxModule],
    declarations: [
        DmTaskCodeFindFormComponent
    ],
    exports: [
        DmTaskCodeFindFormComponent
    ],
})
class DmTaskCodeFindFormModule { }

export { DmTaskCodeFindFormModule };