import {NgModule} from "@angular/core";
import {SupplierCommAdminModule} from "./supplierCommAdmin/supplierCommAdmin.module";
import { LetterDistributionModule } from "./letterDistribution/letterDistribution.module";

@NgModule({
    imports: [
        SupplierCommAdminModule,
        LetterDistributionModule,
    ],
    entryComponents: []
})
class SupplierManagementModule { }

export { SupplierManagementModule };
