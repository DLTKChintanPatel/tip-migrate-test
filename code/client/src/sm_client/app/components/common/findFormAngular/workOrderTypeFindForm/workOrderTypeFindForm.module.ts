import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../findForm/findForm.module";
import { FindFormButtonRowModule } from "../findForm/findFormButtonRow/findFormButtonRow.module";
import { WorkOrderTypeFindFormComponent } from "./workOrderTypeFindForm.component";
import { FindFormGridModule } from "../findForm/findFormGrid/findFormGrid.module";
import { DxCheckBoxModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
        FormsModule,
        FindFormModule,
        BrowserModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        DxCheckBoxModule,
        TipAttributeDirectivesModule,
    ],
    declarations: [
        WorkOrderTypeFindFormComponent
    ],
    exports: [
        WorkOrderTypeFindFormComponent
    ]
})
class WorkOrderTypeFindFormModule { }

export { WorkOrderTypeFindFormModule };