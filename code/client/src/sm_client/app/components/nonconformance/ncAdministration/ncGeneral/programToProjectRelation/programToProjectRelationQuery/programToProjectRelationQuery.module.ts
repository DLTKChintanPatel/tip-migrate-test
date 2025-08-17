import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from '../../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { programToProjectRelationQueryState } from './programToProjectRelationQuery.state';
import { ProgramToProjectRelationQuery } from './programToProjectRelationQuery.component';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { ProgramFindFormModule } from "../../../../../common/findFormAngular/programFindForm/programFindForm.module";
import { TipAttributeDirectivesModule } from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { GenericCodeMaintenanceQueryModule } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceQueryModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    ProgramFindFormModule,
    UIRouterModule.forChild({
      states: [
        programToProjectRelationQueryState
      ]
    }),
  ],
  declarations: [ProgramToProjectRelationQuery]
})
class ProgramToProjectRelationQueryModule { }

export { ProgramToProjectRelationQueryModule };
