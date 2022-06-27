import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../findForm/findForm.module";
import { FindFormButtonRowModule } from "../findForm/findFormButtonRow/findFormButtonRow.module";
import { PersonApprovalGroupFindFormComponent } from "./personApprovalGroupFindForm.component";
import { FindFormGridModule } from "../findForm/findFormGrid/findFormGrid.module";
import { TipInfoDrilldownModule } from "../../tipInfoDrilldown/tipInfoDrilldown.module";
import { CommonModule } from '@angular/common'; 
import { DocumentReassingmentModule } from "../documentReassignment/documentReassignment.module";

@NgModule({
    imports: [
        FormsModule,
        FindFormModule,
        BrowserModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        TipInfoDrilldownModule,
        CommonModule,
        DocumentReassingmentModule
    ],
    declarations: [
        PersonApprovalGroupFindFormComponent
    ],
    exports: [
        PersonApprovalGroupFindFormComponent
    ]
})
class PersonApprovalGroupFindFormModule { }

export { PersonApprovalGroupFindFormModule };