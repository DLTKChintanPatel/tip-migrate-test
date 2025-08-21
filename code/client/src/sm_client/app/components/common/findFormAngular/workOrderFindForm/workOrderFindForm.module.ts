import { NgModule  } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { WorkOrderFindFormComponent } from "./workOrderFindForm.component";
import { FindFormGridModule } from "../genericFindForm/findFormGrid/findFormGrid.module";
import { DxCheckBoxModule } from "devextreme-angular";
import { ContractFindFormModule } from '../contractFindForm/contractFindForm.module';
import { ProjectFindFormModule } from '../projectFindForm/projectFindForm.module';
import { TipInfoDrilldownModule } from "../../tipInfoDrilldown/tipInfoDrilldown.module";
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        FindFormModule,
        BrowserModule,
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
    ],})
class WorkOrderFindFormModule { }

export { WorkOrderFindFormModule };