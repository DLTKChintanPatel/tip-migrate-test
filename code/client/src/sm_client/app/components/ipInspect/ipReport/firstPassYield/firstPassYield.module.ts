import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from '@angular/common';
import { FirstPassYield } from './firstPassYield.component';
// MIGRATION: UI-Router import disabled during Angular Router migration
// // MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { CommodityFindFormModule } from '../../../common/findFormAngular/commodityFindForm/commodityFindForm.module';
import { FactoryFindFormModule } from '../../../common/findFormAngular/factoryFindForm/factoryFindForm.module';
import { LocationFindFormModule } from '../../../common/findFormAngular/locationFindForm/locationFindForm.module';
import { OperationFindFormModule } from '../../../common/findFormAngular/operationFindForm/operationFindForm.module';
import { PartGroupFindFormModule } from '../../../common/findFormAngular/partGroupFindForm/partGroupFindForm.module';
import { PartNumberFindFormModule } from '../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module';
import { ProgramFindFormModule } from '../../../common/findFormAngular/programFindForm/programFindForm.module';
import { ProjectFindFormModule } from '../../../common/findFormAngular/projectFindForm/projectFindForm.module';
import { WorkCenterFindFormModule } from '../../../common/findFormAngular/workCenterFindForm/workCenterFindForm.module';
import { WorkOrderFindFormModule } from '../../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module';
import { FormsModule } from '@angular/forms';
import { TipDateFieldModule } from "src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        PartNumberFindFormModule,
        WorkOrderFindFormModule,
        OperationFindFormModule,
        FactoryFindFormModule,
        WorkCenterFindFormModule,
        CommodityFindFormModule,
        PartGroupFindFormModule,
        LocationFindFormModule,
        ProjectFindFormModule,
        ProgramFindFormModule,
        TipDateFieldModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([]),
        FirstPassYield
    ],
})
class FirstPassYieldModule { }
export { FirstPassYieldModule }
