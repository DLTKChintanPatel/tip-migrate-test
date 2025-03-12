import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { chVoidComplaintQueryState } from './chVoidComplaintQuery.state';
import { ChVoidComplaintQuery } from './chVoidComplaintQuery.component';
import { TipAttributeDirectivesModule } from '../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryModule } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";

import { PartNumberFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module';
import { SourceCodeFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/sourceCodeFindForm/sourceCodeFindForm.module';
import { CustomerFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.module';
import { ComplaintFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/complaintFindForm/complaintFindForm.module';
import { TipDateFieldModule } from "../../../../../tipBasicComponents/tip-date-field/tip-date-field.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    PartNumberFindFormModule,
    SourceCodeFindFormModule,
    CustomerFindFormModule,
    ComplaintFindFormModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceQueryModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    TipDateFieldModule,
    UIRouterModule.forChild({
      states: [
        chVoidComplaintQueryState
      ]
    }),
  ],
  declarations: [ChVoidComplaintQuery]
})
class ChVoidComplaintQueryModule { }

export { ChVoidComplaintQueryModule };
