import {NgModule} from "@angular/core";
import {SupplierCommAdminModule} from "./supplierCommAdmin/supplierCommAdmin.module";
import { LetterDistributionModule } from "./letterDistribution/letterDistribution.module";
import { ViewMonthlyResultsModule } from "./viewMonthlyResults/viewMonthlyResults.module";
import { PurchasingDetailModule } from "./purchasingDetail/purchasingDetail.module";
import { SupplierRecoveryModule } from "./supplierRecovery/supplierRecovery.module";
import { BidCalculatorModule } from "./bidCalculator/bidCalculator.module";
import { supplierManagementState } from "./supplierManagement.state";
import { UIRouterModule } from "@uirouter/angular";
import { SupplierManagementComponent } from "./supplierManagement.component";

@NgModule({
    imports: [
        SupplierCommAdminModule,
        LetterDistributionModule,
        ViewMonthlyResultsModule,
        PurchasingDetailModule,
        SupplierRecoveryModule,
        BidCalculatorModule,
        UIRouterModule.forChild({
          states: [
              supplierManagementState
          ]
      }),
    ],
    entryComponents: [],
    declarations: [SupplierManagementComponent]
})
class SupplierManagementModule { }

export { SupplierManagementModule };
