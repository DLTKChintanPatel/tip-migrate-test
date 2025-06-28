import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxCheckBoxModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { PartCriticalityFindFormModule } from "../../../common/findFormAngular/partCriticalityFindForm/partCriticalityFindForm.module";
import { PartNumberFindFormModule } from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { WorkOrderFindFormModule } from "../../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { TraceableBOMQueryComponent } from "./traceableBOMQuery.component";
import { traceableBOMQueryState } from "./traceableBOMQuery.state";
import { TipDateFieldModule } from "../../../tipBasicComponents/tip-date-field/tip-date-field.module";


@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        CommonModule,
        DxCheckBoxModule,
        PartNumberFindFormModule,
        WorkOrderFindFormModule,
        PartCriticalityFindFormModule,
        TipAttributeDirectivesModule,
        TipDateFieldModule,
        UIRouterModule.forChild({
            states: [
                traceableBOMQueryState
            ]
        }),
    ],
    declarations: [TraceableBOMQueryComponent]
})

class TraceableBOMQueryModule {};

export { TraceableBOMQueryModule };