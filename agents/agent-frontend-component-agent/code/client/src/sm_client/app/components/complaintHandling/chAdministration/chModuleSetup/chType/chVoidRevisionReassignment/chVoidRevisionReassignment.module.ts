import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxCheckBoxModule } from "devextreme-angular";
import { ChVoidRevisionReassignmentComponent } from "./chVoidRevisionReassignment.component";
import { chVoidRevisionReassignmentState } from "./chVoidRevisionReassignment.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule,
        UIRouterModule.forChild({
            states: [
                chVoidRevisionReassignmentState
            ],
        }),
    ],
    declarations: [ChVoidRevisionReassignmentComponent]
})

class ChVoidRevisionReassignmentModule {  }

export { ChVoidRevisionReassignmentModule };