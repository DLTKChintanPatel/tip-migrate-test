import {NgModule} from "@angular/core";
import {SupplierCommAdminModule} from "./supplierCommAdmin/supplierCommAdmin.module";
import { LetterDistributionModule } from "./letterDistribution/letterDistribution.module";
import { ViewMonthlyResultsModule } from "./angular/viewMonthlyResults/viewMonthlyResults.module";

@NgModule({
    imports: [
        SupplierCommAdminModule,
        LetterDistributionModule,
        ViewMonthlyResultsModule
    ],
    entryComponents: []
})
class SupplierManagementModule { }

export { SupplierManagementModule };
