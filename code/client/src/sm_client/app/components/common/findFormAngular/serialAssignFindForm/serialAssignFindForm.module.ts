import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { SerialAssignFindFormComponent } from "./serialAssignFindForm.component";
import { FindFormGridModule } from "../genericFindForm/findFormGrid/findFormGrid.module";
import { PartNumberFindFormModule } from "../partNumberFindForm/partNumberFindForm.module";
import { WorkOrderFindFormModule } from "../workOrderFindForm/workOrderFindForm.module";

@NgModule({
    imports: [
        FormsModule,
        FindFormModule,
        BrowserModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        PartNumberFindFormModule,
        WorkOrderFindFormModule
    ],
    declarations: [
        SerialAssignFindFormComponent
    ],
    exports: [
        SerialAssignFindFormComponent
    ]
})
class SerialAssignFindFormModule { }

export { SerialAssignFindFormModule };