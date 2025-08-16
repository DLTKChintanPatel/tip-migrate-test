import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from '../../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { programToNcrApprovalRelationQueryState } from './programToNcrApprovalRelationQuery.state';
import { ProgramToNcrApprovalRelationQuery } from './programToNcrApprovalRelationQuery.component';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { TipAttributeDirectivesModule } from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { GenericCodeMaintenanceQueryModule } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { ProgramFindFormModule } from "../../../../../common/findFormAngular/programFindForm/programFindForm.module";
import { DxCheckBoxModule } from "devextreme-angular";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceQueryModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    ProgramFindFormModule,
    DxCheckBoxModule,
    UIRouterModule.forChild({
      states: [
        programToNcrApprovalRelationQueryState
      ]
    }),
  ],
  declarations: [ProgramToNcrApprovalRelationQuery]
})
class ProgramToNcrApprovalRelationQueryModule { }

export { ProgramToNcrApprovalRelationQueryModule };
