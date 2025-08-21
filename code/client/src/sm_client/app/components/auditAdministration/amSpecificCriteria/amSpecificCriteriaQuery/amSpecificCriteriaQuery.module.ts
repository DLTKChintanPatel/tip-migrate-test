import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// // MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { AmSpecificCriteriaQuery } from './amSpecificCriteriaQuery.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { RouterModule } from "@angular/router";
import { DxCheckBoxModule } from "devextreme-angular";
import { GenericCodeMaintenanceQueryModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { AuditTypeFindFormModule } from "../../../common/findFormAngular/auditTypeFindForm/auditTypeFindForm.module";
import { LocationFindFormModule } from "../../../common/findFormAngular/locationFindForm/locationFindForm.module";
import { PartNumberFindFormModule } from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { SupplierFindFormModule } from "../../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { ProcessFindFormModule } from '../../../common/findFormAngular/processFindForm/processFindForm.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        DxCheckBoxModule,
        GenericCodeMaintenanceQueryModule,
        GenericCodeMaintenanceQueryButtonRowModule,
        AuditTypeFindFormModule,
        LocationFindFormModule,
        SupplierFindFormModule,
        PartNumberFindFormModule,
        ProcessFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        AmSpecificCriteriaQuery
    ],
})
class AmSpecificCriteriaQueryModule { }

export { AmSpecificCriteriaQueryModule };
