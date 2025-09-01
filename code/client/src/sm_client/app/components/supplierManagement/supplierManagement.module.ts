import {NgModule} from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';

import { LetterDistributionModule } from "./letterDistribution/letterDistribution.module";
import { ViewMonthlyResultsModule } from "./viewMonthlyResults/viewMonthlyResults.module";
import { PurchasingDetailModule } from "./purchasingDetail/purchasingDetail.module";
import { SupplierRecoveryModule } from "./supplierRecovery/supplierRecovery.module";
import { BidCalculatorModule } from "./bidCalculator/bidCalculator.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { SupplierManagementComponent  } from './supplierManagement.component';

@NgModule({
    imports: [
        SupplierCommAdminModule,
        LetterDistributionModule,
        ViewMonthlyResultsModule,
        PurchasingDetailModule,
        SupplierRecoveryModule,
        BidCalculatorModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./supplierCommAdminModule').then(m => m.LetterDistributionModule),
    children: []
  }
]),
        SupplierManagementComponent
    ],
})
class SupplierManagementModule { }

export { SupplierManagementModule };
