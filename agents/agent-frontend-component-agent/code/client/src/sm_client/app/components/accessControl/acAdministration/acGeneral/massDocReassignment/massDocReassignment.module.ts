import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { MassDocReassignmentQueryModule } from './massDocReassignmentQuery/massDocReassignmentQuery.module';
import { MassDocReassignmentListModule } from './massDocReassignmentList/massDocReassignmentList.module';
import { MassDocReassignmentFormViewModule } from './massDocReassignmentFormView/massDocReassignmentFormView.module';
import { MassDocReassignment }  from './massDocReassignment.component';
import { massDocReassignmentState } from './massDocReassignment.state';
import { GenericCodeMaintenanceModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { FormsModule } from "@angular/forms";
import { ReassigneeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { LoginIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    LoginIdFindFormModule,
    ReassigneeFindFormModule,
    UIRouterModule.forChild({
      states: [
        massDocReassignmentState
      ]
    }),
    MassDocReassignmentQueryModule,
    MassDocReassignmentListModule,
    MassDocReassignmentFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule,
    TipAttributeDirectivesModule
  ],
  declarations: [ MassDocReassignment ],
  
})
class MassDocReassignmentModule { }

export { MassDocReassignmentModule };
