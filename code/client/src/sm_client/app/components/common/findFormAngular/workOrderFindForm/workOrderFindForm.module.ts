import { NgModule } from "@angular/core";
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

@NgModule({
    imports: [
        FormsModule,
        FindFormModule,
        BrowserModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        DxCheckBoxModule,
        ContractFindFormModule,
        ProjectFindFormModule,
        TipInfoDrilldownModule,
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