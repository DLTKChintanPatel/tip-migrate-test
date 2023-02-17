import {NgModule} from "@angular/core";
import {SupplierCommAdminModule} from "./supplierCommAdmin/supplierCommAdmin.module";
import { LetterDistributionModule } from "./letterDistribution/letterDistribution.module";
import { ViewMonthlyResultsModule } from "./viewMonthlyResults/viewMonthlyResults.module";
import { PurchasingDetailModule } from "./angular/purchasingDetail/purchasingDetail.module";

@NgModule({
    imports: [
        SupplierCommAdminModule,
        LetterDistributionModule,
        ViewMonthlyResultsModule,
        PurchasingDetailModule
    ],
    entryComponents: []
})
class SupplierManagementModule { }

export { SupplierManagementModule };
