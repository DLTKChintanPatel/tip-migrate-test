import { NgModule  } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { OperationFindFormComponent } from "./operationFindForm.component";
import { FindFormGridModule } from "../genericFindForm/findFormGrid/findFormGrid.module";
import { DxCheckBoxModule } from 'devextreme-angular';
import { MfgPlanFindFormModule  } from "../mfgPlanFindForm/mfgPlanFindForm.module";
import { FindFormSaveQueryModule } from 'src/sm_client/app/components/tipBasicComponents/findFormSaveQuery/findFormSaveQuery.module';

@NgModule({
    imports: [
        FormsModule,
        TipTrimSpaceModule,
        FindFormModule,
        BrowserModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        DxCheckBoxModule,
        MfgPlanFindFormModule,
        FindFormSaveQueryModule,
        OperationFindFormComponent
    ],
    exports: [
        OperationFindFormComponent
    ],
})
class OperationFindFormModule { }

export { OperationFindFormModule };