import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from '@angular/common';
// MIGRATION: UI-Router import disabled during Angular Router migration
// // MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { CommodityFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.module';
import { FactoryFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.module';
import { LocationFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module';
import { OperationFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.module';
import { PartGroupFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/partGroupFindForm/partGroupFindForm.module';
import { PartNumberFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module';
import { ProgramFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.module';
import { ProjectFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.module';
import { WorkCenterFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.module';
import { WorkOrderFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.module';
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
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./firstPassYield').then(m => m., )
  }
]),
        FirstPassYield
    ],
})
class FirstPassYieldModule { }
export { FirstPassYieldModule }
