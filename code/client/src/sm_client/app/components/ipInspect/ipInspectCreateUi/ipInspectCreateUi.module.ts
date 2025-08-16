import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import {TipAttributeDirectivesModule} from "../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import {IpInspectCreateUi} from "./ipInspectCreateUi.component";
import {IpInspectCreateUiState} from "./ipInspectCreateUi.state";
import {DataSegmentFindFormModule} from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import {TipZoomMemoFormModule} from "../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import {TipAdminUiDrawerModule} from "../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import {TipUiSortableModule} from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { DragDropModule } from '@angular/cdk/drag-drop';
import {TipValidationTypeInfoModule} from "../../tipBasicComponents/tip-validation-type-info/tip-validation-type-info.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        GridModule,
        UIRouterModule.forChild({
            states: [
                IpInspectCreateUiState
            ]
        }),
        DataSegmentFindFormModule,
        TipZoomMemoFormModule,
        TipAdminUiDrawerModule,
        TipUiSortableModule,
    DragDropModule,
        TipValidationTypeInfoModule,
        TipQaUiModule,
    ],
    declarations: [IpInspectCreateUi]
})
class IpInspectCreateUiModule { }

export { IpInspectCreateUiModule };
