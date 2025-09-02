import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { DxHtmlEditorModule } from "devextreme-angular";
import { GenericNotificationTemplate } from './genericNotificationTemplate.component';

@NgModule({
    imports: [
        FormsModule,
        TipTrimSpaceModule,
        CommonModule,
        DxHtmlEditorModule,
        GenericNotificationTemplate  // Import standalone component
    ],
    declarations: [
        // GenericNotificationTemplate removed - standalone components cannot be declared
    ],
    exports: [
        GenericNotificationTemplate
    ],
})
export class GenericNotificationTemplateModule { }