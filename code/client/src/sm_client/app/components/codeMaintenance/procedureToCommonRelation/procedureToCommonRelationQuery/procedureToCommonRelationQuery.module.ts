import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { procedureToCommonRelationQueryState } from './procedureToCommonRelationQuery.state';
import { ProcedureToCommonRelationQuery } from './procedureToCommonRelationQuery.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { ProcedureCodeFindFormModule } from "../../../common/findFormAngular/procedureCodeFindForm/procedureCodeFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceQueryModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    ProcedureCodeFindFormModule,
    UIRouterModule.forChild({
      states: [
        procedureToCommonRelationQueryState
      ]
    }),
  ],
  declarations: [ProcedureToCommonRelationQuery]
})
class ProcedureToCommonRelationQueryModule { }

export { ProcedureToCommonRelationQueryModule };
