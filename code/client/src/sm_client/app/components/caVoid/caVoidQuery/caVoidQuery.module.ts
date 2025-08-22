import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { CaVoidQuery } from './caVoidQuery.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { TipQaUiModule } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.module";

import { WorkOrderFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.module';
import { PartNumberFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module';
import { SupplierFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.module';
import { CommodityFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.module';
import { CorrectiveActionFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/correctiveActionFindForm/correctiveActionFindForm.module';
import { ReassigneeFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipQaUiModule,
        WorkOrderFindFormModule,
        PartNumberFindFormModule,
        SupplierFindFormModule,
        CommodityFindFormModule,
        CorrectiveActionFindFormModule,
        ReassigneeFindFormModule,
        TipAttributeDirectivesModule,
        GenericCodeMaintenanceQueryModule,
        GenericCodeMaintenanceQueryButtonRowModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        CaVoidQuery
    ],
})
class CaVoidQueryModule { }

export { CaVoidQueryModule };
