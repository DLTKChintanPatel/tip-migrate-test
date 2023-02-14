import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { ApprovalGroupListComponent } from "./approvalGroupList.component";
import { approvalGroupListState } from "./approvalGroupList.state";



@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        GridModule,
        UIRouterModule.forChild({
            states: [
              approvalGroupListState
            ]
          }),
    ],
    declarations: [ ApprovalGroupListComponent ],
    entryComponents: []
})
class ApprovalGroupListModule {};

export { ApprovalGroupListModule };