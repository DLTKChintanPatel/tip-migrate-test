import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DxCheckBoxModule } from "devextreme-angular";
import { ChVoidRevisionReassignmentComponent } from "./chVoidRevisionReassignment.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { chVoidRevisionReassignmentState } from ...;

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ChVoidRevisionReassignmentComponent]
})

class ChVoidRevisionReassignmentModule {  }

export { ChVoidRevisionReassignmentModule };