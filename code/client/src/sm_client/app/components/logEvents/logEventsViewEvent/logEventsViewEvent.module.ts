import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxCheckBoxModule, DxHtmlEditorModule } from "devextreme-angular";
import { DataSegmentFindFormModule } from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { PartNumberFindFormModule } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { SerialAssignFindFormModule } from "../../common/findFormAngular/serialAssignFindForm/serialAssignFindForm.module";
import { WorkOrderFindFormModule } from "../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { TipAdminUiDrawerModule } from "../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { DragDropModule } from '@angular/cdk/drag-drop';
import { LogEventsViewEventComponent } from "./logEventsViewEvent.components";
import { logEventsViewEventState } from "./logEventsViewEvent.state";
import {TipAttributeDirectivesModule} from "../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { TipDateFieldModule } from "../../tipBasicComponents/tip-date-field/tip-date-field.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAdminUiDrawerModule,
        TipQaUiModule,
        TipUiSortableModule,
    DragDropModule,
        DxCheckBoxModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        PartNumberFindFormModule,
        DataSegmentFindFormModule,
        WorkOrderFindFormModule,
        SerialAssignFindFormModule,
        TipDateFieldModule,
        UIRouterModule.forChild({
            states: [
                logEventsViewEventState
            ]
        }),
        TipAttributeDirectivesModule,
    ],
    exports: [
        LogEventsViewEventComponent
    ],
    declarations: [
        LogEventsViewEventComponent
    ],
})

class LogEventsViewEventModule{ }
export {LogEventsViewEventModule}