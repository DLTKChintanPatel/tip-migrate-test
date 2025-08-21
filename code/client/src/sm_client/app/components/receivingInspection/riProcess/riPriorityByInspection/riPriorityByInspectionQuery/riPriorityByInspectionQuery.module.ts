import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// // MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { RiPriorityByInspectionQuery } from './riPriorityByInspectionQuery.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { RouterModule } from "@angular/router";
import { GenericCodeMaintenanceQueryModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";

import { SupplierFindFormModule } from '../../../../common/findFormAngular/supplierFindForm/supplierFindForm.module';
import { PartNumberFindFormModule } from '../../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module';
import { PoNumberFindFormModule } from '../../../../common/findFormAngular/poNumberFindForm/poNumberFindForm.module';
// import { ReceiverFindFormModule } from './riPriorityByInspectionQuery.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        SupplierFindFormModule,
        PartNumberFindFormModule,
        PoNumberFindFormModule,
        // ReceiverFindFormModule,
        TipAttributeDirectivesModule,
        GenericCodeMaintenanceQueryModule,
        GenericCodeMaintenanceQueryButtonRowModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([]),
        RiPriorityByInspectionQuery
    ],
})
class RiPriorityByInspectionQueryModule { }

export { RiPriorityByInspectionQueryModule };
