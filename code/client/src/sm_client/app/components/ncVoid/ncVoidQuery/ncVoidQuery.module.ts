import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { NcVoidQuery } from './ncVoidQuery.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";

import { WorkOrderFindFormModule } from "../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { SupplierFindFormModule } from "../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { PartNumberFindFormModule } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { ReceiverFindFormModule } from "../../common/findFormAngular/receiverFindForm/receiverFindForm.module";
import { CommodityFindFormModule } from "../../common/findFormAngular/commodityFindForm/commodityFindForm.module";
import { ReassigneeFindFormModule } from "../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipQaUiModule,
        WorkOrderFindFormModule,
        SupplierFindFormModule,
        PartNumberFindFormModule,
        ReceiverFindFormModule,
        CommodityFindFormModule,
        ReassigneeFindFormModule,
        TipAttributeDirectivesModule,
        GenericCodeMaintenanceQueryModule,
        GenericCodeMaintenanceQueryButtonRowModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        NcVoidQuery
    ],
})
class NcVoidQueryModule { }

export { NcVoidQueryModule };
