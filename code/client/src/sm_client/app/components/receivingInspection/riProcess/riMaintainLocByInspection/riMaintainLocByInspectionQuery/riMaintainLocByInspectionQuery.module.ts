import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// // MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { RiMaintainLocByInspectionQuery } from './riMaintainLocByInspectionQuery.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { RouterModule } from "@angular/router";
import { GenericCodeMaintenanceQueryModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import {SupplierFindFormModule} from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.module";
import {WarehouseFindFormModule} from "src/sm_client/app/components/common/findFormAngular/warehouseFindForm/warehouseFindForm.module";
import {FactoryFindFormModule} from "src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.module";
import {PoNumberFindFormModule} from "src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.module";
import {PartNumberFindFormModule} from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import {LocationFindFormModule} from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module";
import {ReceiverFindFormModule} from "src/sm_client/app/components/common/findFormAngular/receiverFindForm/receiverFindForm.module";
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        GenericCodeMaintenanceQueryModule,
        GenericCodeMaintenanceQueryButtonRowModule,
        TipDateFieldModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        SupplierFindFormModule,
        WarehouseFindFormModule,
        FactoryFindFormModule,
        PoNumberFindFormModule,
        PartNumberFindFormModule,
        LocationFindFormModule,
        ReceiverFindFormModule,
        RiMaintainLocByInspectionQuery
    ],
})
class RiMaintainLocByInspectionQueryModule { }

export { RiMaintainLocByInspectionQueryModule };
