import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../findForm/findForm.module";
import { FindFormButtonRowModule } from "../findForm/findFormButtonRow/findFormButtonRow.module";
import { DocumentReassingmentComponent } from "./documentReassignment.component";
import { FindFormGridModule } from "../findForm/findFormGrid/findFormGrid.module";
import { TipAttributeDirectivesModule } from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { CommonModule } from '@angular/common'; 
import { ApprovalIdsModule } from "../approvalIds/approvalIds.module";
import { PersonApprovalGroupFindFormModule } from "../personApprovalGroupFindForm/personApprovalGroupFindForm.module";

@NgModule({
    imports: [
        FormsModule,
        FindFormModule,
        BrowserModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        TipAttributeDirectivesModule,
        CommonModule,
        ApprovalIdsModule,
        PersonApprovalGroupFindFormModule
    ],
    declarations: [
        DocumentReassingmentComponent
    ],
    exports: [
        DocumentReassingmentComponent
    ]
})
class DocumentReassingmentModule { }

export { DocumentReassingmentModule };