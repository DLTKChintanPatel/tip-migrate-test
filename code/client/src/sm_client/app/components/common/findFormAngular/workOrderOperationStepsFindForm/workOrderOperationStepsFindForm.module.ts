import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../findForm/findForm.module";
import { FindFormButtonRowModule } from "../findForm/findFormButtonRow/findFormButtonRow.module";
import { WorkOrderOperationStepsFindFormComponent } from "./workOrderOperationStepsFindForm.component";
import { FindFormGridModule } from "../findForm/findFormGrid/findFormGrid.module";
import { TipAttributeDirectivesModule } from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
        FormsModule,
        FindFormModule,
        BrowserModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        TipAttributeDirectivesModule,
    ],
    declarations: [
        WorkOrderOperationStepsFindFormComponent
    ],
    exports: [
        WorkOrderOperationStepsFindFormComponent
    ]
})
class WorkOrderOperationStepsFindFormModule { }

export { WorkOrderOperationStepsFindFormModule };