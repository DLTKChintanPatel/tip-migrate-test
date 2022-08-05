import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { DxHtmlEditorModule } from "devextreme-angular";
import { GenericNotificationTemplate } from "./genericNotificationTemplate.component";


@NgModule({
  imports: [
    BrowserModule,
    FormsModule,
    CommonModule,
    DxHtmlEditorModule
  ],
  declarations: [ GenericNotificationTemplate ],
  entryComponents: []
})
class GenericNotificationTemplateModule { }

export { GenericNotificationTemplateModule };