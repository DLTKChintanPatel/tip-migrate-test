import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { DxHtmlEditorModule } from "devextreme-angular";
import { GenericNotificationTemplate } from "./genericNotificationTemplate.component";


@NgModule({
  imports: [FormsModule,
		TipTrimSpaceModule,
    CommonModule,
    DxHtmlEditorModule
  ],
  declarations: [ GenericNotificationTemplate ],
  exports: [
    GenericNotificationTemplate
  ],
  
})
class GenericNotificationTemplateModule { }

export { GenericNotificationTemplateModule };