

import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { DragDropModule } from '@angular/cdk/drag-drop';
import { SourceIdentificationComponent } from "./sourceIdentification.component";
import { sourceIdentificationState } from "./sourceIdentification.state";


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        TipInfoDrilldownModule,
        TipQaUiModule,
        TipUiSortableModule,
        DragDropModule,
        UIRouterModule.forChild({
            states: [
                sourceIdentificationState
            ]
        }),
    ],
    declarations: [ SourceIdentificationComponent]
})

export class SourceIdentificationModule {};