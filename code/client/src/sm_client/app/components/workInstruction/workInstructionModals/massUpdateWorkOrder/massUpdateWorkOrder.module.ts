import { CommonModule } from "@angular/common";
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
import {DxCheckBoxModule, DxHtmlEditorModule} from "devextreme-angular";
import { MassUpdateWorkOrderController } from "./massUpdateWorkOrder.component";
import { FindFormTextAttachmentModule } from "src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormTextAttachment/findFormTextAttachment.module";import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule,
        GridModule,
        FindFormTextAttachmentModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        MassUpdateWorkOrderController
    ],
    exports: [
        MassUpdateWorkOrderController
    ],
})
class MassUpdateWorkOrderModule {};

export { MassUpdateWorkOrderModule };
