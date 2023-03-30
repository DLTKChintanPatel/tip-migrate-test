import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { NotificationTemplateFindFormComponent } from "./notificationTemplateFindForm.component";
import { FindFormGridModule } from "../genericFindForm/findFormGrid/findFormGrid.module";
import { CommonModule } from "@angular/common";
import { DxHtmlEditorModule } from 'devextreme-angular';

@NgModule({
    imports: [
        FormsModule,
        FindFormModule,
        BrowserModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        CommonModule,
        DxHtmlEditorModule
    ],
    declarations: [
        NotificationTemplateFindFormComponent
    ],
    exports: [
        NotificationTemplateFindFormComponent
    ]
})
class NotificationTemplateFindFormModule { }

export { NotificationTemplateFindFormModule };