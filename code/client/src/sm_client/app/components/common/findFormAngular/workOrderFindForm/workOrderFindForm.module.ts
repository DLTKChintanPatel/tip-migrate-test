import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";

import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { WorkOrderFindFormComponent } from "./workOrderFindForm.component";
import { FindFormGridModule } from "../genericFindForm/findFormGrid/findFormGrid.module";
import { DxCheckBoxModule } from "devextreme-angular";
import { ContractFindFormModule } from '../contractFindForm/contractFindForm.module';
import { ProjectFindFormModule } from '../projectFindForm/projectFindForm.module';
import { TipInfoDrilldownModule } from "../../tipInfoDrilldown/tipInfoDrilldown.module";
import { TipDateFieldModule } from "../../../tipBasicComponents/tip-date-field/tip-date-field.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        FindFormModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        DxCheckBoxModule,
        ContractFindFormModule,
        ProjectFindFormModule,
        TipInfoDrilldownModule,
        TipDateFieldModule
    ],
    declarations: [
        WorkOrderFindFormComponent
    ],
    exports: [
        WorkOrderFindFormComponent
    ]
})
class WorkOrderFindFormModule { }

export { WorkOrderFindFormModule };