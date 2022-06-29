import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../findForm/findForm.module";
import { FindFormButtonRowModule } from "../findForm/findFormButtonRow/findFormButtonRow.module";
import { FindFormTextAttachmentModule } from "../FindForm/findFormTextAttachment/findFormTextAttachment.module";
import { MemoTextFindFormComponent } from "./memoTextFindForm.component";
import { FindFormGridModule } from "../findForm/findFormGrid/findFormGrid.module";

@NgModule({
    imports: [
        FormsModule,
        FindFormModule,
        BrowserModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        FindFormTextAttachmentModule
    ],
    declarations: [
        MemoTextFindFormComponent
    ],
    exports: [
        MemoTextFindFormComponent
    ]
})
class MemoTextFindFormModule { }

export { MemoTextFindFormModule };