import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../findForm/findForm.module";
import { FindFormButtonRowModule } from "../findForm/findFormButtonRow/findFormButtonRow.module";
import { StandardDispositionFindFormComponent } from "./standardDispositionFindForm.component";
import { FindFormGridModule } from "../findForm/findFormGrid/findFormGrid.module";
import { FindFormTextAttachmentModule } from "../FindForm/findFormTextAttachment/findFormTextAttachment.module";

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
        StandardDispositionFindFormComponent
    ],
    exports: [
        StandardDispositionFindFormComponent
    ]
})
class StandardDispositionFindFormModule { }

export { StandardDispositionFindFormModule };