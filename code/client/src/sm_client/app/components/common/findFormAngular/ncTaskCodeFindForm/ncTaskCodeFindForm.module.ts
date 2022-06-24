import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../findForm/findForm.module";
import { FindFormButtonRowModule } from "../findForm/findFormButtonRow/findFormButtonRow.module";
import { FindFormGridModule } from "../findForm/findFormGrid/findFormGrid.module";
import { TipAttributeDirectivesModule } from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { NcTaskCodeFindFormComponent } from "./ncTaskCodeFindForm.component";
import { FindFormTextAttachmentModule } from "../findForm/findFormTextAttachment/findFormTextAttachment.module";

@NgModule({
    imports: [
        FormsModule,
        FindFormModule,
        BrowserModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        TipAttributeDirectivesModule,
        FindFormTextAttachmentModule,
    ],
    declarations: [
        NcTaskCodeFindFormComponent
    ],
    exports: [
        NcTaskCodeFindFormComponent
    ]
})
class NcTaskCodeFindFormModule { }

export { NcTaskCodeFindFormModule };