import { FormsModule } from '@angular/forms';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { fmeTypeVoidRevisionReassignmentState } from ...;
import { FmeTypeVoidRevisionReassignmentComponent } from "./fmeTypeVoidRevisionReassignment.component";
import { CommonModule } from "@angular/common";
import { DxCheckBoxModule } from 'devextreme-angular';

@NgModule({
    imports: [
        CommonModule,
        TipAttributeDirectivesModule,
        FormsModule,
        DxCheckBoxModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [FmeTypeVoidRevisionReassignmentComponent],
})
class FmeTypeVoidRevisionReassignmentModule {};
export { FmeTypeVoidRevisionReassignmentModule };