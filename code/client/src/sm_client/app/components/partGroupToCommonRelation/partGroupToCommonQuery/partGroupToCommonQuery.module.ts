import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular"; 

import { TipAttributeDirectivesModule } from '../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { PartGroupToCommonQuery } from './partGroupToCommonQuery.component';
import { partGroupToCommonCritQueryState } from "./partGroupToCommonQuery.state";
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "./../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { PartGroupFindFormModule } from "../../common/findFormAngular/partGroupFindForm/partGroupFindForm.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      TipAttributeDirectivesModule,
      GenericCodeMaintenanceQueryModule,
      GenericCodeMaintenanceQueryButtonRowModule,
      PartGroupFindFormModule,
      UIRouterModule.forChild({
        states: [
          partGroupToCommonCritQueryState
        ]
      }),
    ],
    declarations: [PartGroupToCommonQuery]
  })

  class PartGroupToCommonQueryModule { }

  export { PartGroupToCommonQueryModule };

