import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";

import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { ApprovalIdsComponent } from "./approvalIds.component";
import { FindFormGridModule } from "../genericFindForm/findFormGrid/findFormGrid.module";

@NgModule({
    imports: [
        FormsModule,
        FindFormModule,
        FindFormButtonRowModule,
        FindFormGridModule
    ],
    declarations: [
        ApprovalIdsComponent
    ],
    exports: [
        ApprovalIdsComponent
    ]
})
class ApprovalIdsModule { }

export { ApprovalIdsModule };