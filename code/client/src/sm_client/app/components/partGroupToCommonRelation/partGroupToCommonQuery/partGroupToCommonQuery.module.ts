import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router"; 

import { TipAttributeDirectivesModule } from '../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { PartGroupToCommonQuery } from './partGroupToCommonQuery.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { partGroupToCommonCritQueryState } from ...;
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "./../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { PartGroupFindFormModule } from "../../common/findFormAngular/partGroupFindForm/partGroupFindForm.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
		TipTrimSpaceModule,
      TipAttributeDirectivesModule,
      GenericCodeMaintenanceQueryModule,
      GenericCodeMaintenanceQueryButtonRowModule,
      PartGroupFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [PartGroupToCommonQuery]
  })

  class PartGroupToCommonQueryModule { }

  export { PartGroupToCommonQueryModule };

