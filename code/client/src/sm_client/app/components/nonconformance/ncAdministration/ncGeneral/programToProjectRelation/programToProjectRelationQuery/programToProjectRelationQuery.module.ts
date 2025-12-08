import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { ModuleAccessGuard } from '../../../../../../services/module-access.guard';
// 
// MIGRATION: State import disabled
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { ProgramFindFormModule } from "src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.module";
import { GenericCodeMaintenanceQueryModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        GenericCodeMaintenanceQueryModule,
        GenericCodeMaintenanceQueryButtonRowModule,
        ProgramFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
  }
]),
    ],
})
export class ProgramtoprojectrelationqueryModule {}