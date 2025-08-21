import { NgModule  } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { SerialAssignFindFormComponent } from "./serialAssignFindForm.component";
import { FindFormGridModule } from "../genericFindForm/findFormGrid/findFormGrid.module";
import { PartNumberFindFormModule } from "../partNumberFindForm/partNumberFindForm.module";
import { WorkOrderFindFormModule } from "../workOrderFindForm/workOrderFindForm.module";
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        FindFormModule,
        BrowserModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        PartNumberFindFormModule,
        WorkOrderFindFormModule,
        TipDateFieldModule
    ],
    declarations: [
        SerialAssignFindFormComponent
    ],
    exports: [
        SerialAssignFindFormComponent
    ],})
class SerialAssignFindFormModule { }

export { SerialAssignFindFormModule };