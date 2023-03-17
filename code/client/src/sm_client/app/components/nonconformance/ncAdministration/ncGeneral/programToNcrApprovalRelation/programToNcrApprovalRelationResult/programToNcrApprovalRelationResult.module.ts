import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { programToNcrApprovalRelationResultState } from './programToNcrApprovalRelationResult.state';
import { ProgramToNcrApprovalRelationResult } from './programToNcrApprovalRelationResult.component';
import { CommonModule } from '@angular/common';


@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    LoginIdFindFormModule,
    UIRouterModule.forChild({
      states: [
        programToNcrApprovalRelationResultState
      ]
    }),
  ],
  declarations: [ProgramToNcrApprovalRelationResult]
})
class ProgramToNcrApprovalRelationResultModule { }

export { ProgramToNcrApprovalRelationResultModule };
