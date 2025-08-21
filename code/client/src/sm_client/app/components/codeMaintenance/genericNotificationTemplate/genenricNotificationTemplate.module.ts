import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { DxHtmlEditorModule } from "devextreme-angular";
import { GenericNotificationTemplate } from './genericNotificationTemplate.component';

@NgModule({
    imports: [
        BrowserModule,
        FormsModule,
        TipTrimSpaceModule,
        CommonModule,
        DxHtmlEditorModule,
        GenericNotificationTemplate
    ],
    exports: [
        GenericNotificationTemplate
    ],
})
class GenericNotificationTemplateModule { }

export { GenericNotificationTemplateModule };