import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import {DxCheckBoxModule, DxHtmlEditorModule} from "devextreme-angular";
import { MassUpdateWorkOrderController } from "./massUpdateWorkOrder.component";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import {
    FindFormTextAttachmentModule
} from "../../../common/findFormAngular/genericFindForm/findFormTextAttachment/findFormTextAttachment.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule,
        GridModule,
        FindFormTextAttachmentModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule
    ],
    declarations: [
        MassUpdateWorkOrderController
    ],
    exports: [
        MassUpdateWorkOrderController
    ],
})
class MassUpdateWorkOrderModule {};

export { MassUpdateWorkOrderModule };
