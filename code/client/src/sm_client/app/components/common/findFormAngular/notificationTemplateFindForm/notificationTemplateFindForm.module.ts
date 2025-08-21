import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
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
		TipTrimSpaceModule,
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
    ],
})
class NotificationTemplateFindFormModule { }

export { NotificationTemplateFindFormModule };