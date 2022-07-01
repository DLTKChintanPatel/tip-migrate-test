import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../findForm/findForm.module";
import { FindFormButtonRowModule } from "../findForm/findFormButtonRow/findFormButtonRow.module";
import { OperationFindFormComponent } from "./operationFindForm.component";
import { FindFormGridModule } from "../findForm/findFormGrid/findFormGrid.module";
import { DxCheckBoxModule } from 'devextreme-angular';
import { MfgPlanFindFormModule  } from "../mfgPlanFindForm/mfgPlanFindForm.module";
import { FindFormSaveQueryModule } from "../../../tipBasicComponents/findFormSaveQuery/findFormSaveQuery.module";

@NgModule({
    imports: [
        FormsModule,
        FindFormModule,
        BrowserModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        DxCheckBoxModule,
        MfgPlanFindFormModule,
        FindFormSaveQueryModule
    ],
    declarations: [
        OperationFindFormComponent
    ],
    exports: [
        OperationFindFormComponent
    ]
})
class OperationFindFormModule { }

export { OperationFindFormModule };