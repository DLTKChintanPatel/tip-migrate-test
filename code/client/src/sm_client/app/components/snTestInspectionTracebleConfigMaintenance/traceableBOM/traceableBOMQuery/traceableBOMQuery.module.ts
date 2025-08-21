import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { DxCheckBoxModule } from "devextreme-angular";
import { PartCriticalityFindFormModule } from "../../../common/findFormAngular/partCriticalityFindForm/partCriticalityFindForm.module";
import { PartNumberFindFormModule } from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { WorkOrderFindFormModule } from "../../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { TraceableBOMQueryComponent } from "./traceableBOMQuery.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [TraceableBOMQueryComponent],})

class TraceableBOMQueryModule {};

export { TraceableBOMQueryModule };