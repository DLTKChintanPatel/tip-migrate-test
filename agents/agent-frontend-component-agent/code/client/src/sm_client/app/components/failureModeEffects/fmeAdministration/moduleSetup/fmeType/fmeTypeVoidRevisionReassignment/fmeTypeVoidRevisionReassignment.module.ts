import { FormsModule } from '@angular/forms';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { fmeTypeVoidRevisionReassignmentState } from "./fmeTypeVoidRevisionReassignment.state";
import { FmeTypeVoidRevisionReassignmentComponent } from "./fmeTypeVoidRevisionReassignment.component";
import { CommonModule } from "@angular/common";
import { DxCheckBoxModule } from 'devextreme-angular';

@NgModule({
    imports: [
        CommonModule,
        TipAttributeDirectivesModule,
        FormsModule,
        DxCheckBoxModule,
        UIRouterModule.forChild({
            states: [
                fmeTypeVoidRevisionReassignmentState
            ]
        }),
    ],
    declarations: [FmeTypeVoidRevisionReassignmentComponent],
})
class FmeTypeVoidRevisionReassignmentModule {};
export { FmeTypeVoidRevisionReassignmentModule };