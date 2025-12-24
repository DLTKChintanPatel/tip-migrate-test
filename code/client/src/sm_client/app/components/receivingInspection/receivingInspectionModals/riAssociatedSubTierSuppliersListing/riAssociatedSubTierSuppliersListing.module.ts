import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { SupplierFindFormModule } from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { RiAssociatedSubTierSuppliersListing } from './riAssociatedSubTierSuppliersListing.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        SupplierFindFormModule,
        RiAssociatedSubTierSuppliersListing
    ],
    exports: [RiAssociatedSubTierSuppliersListing]
})
export class RiAssociatedSubTierSuppliersListingModule {}

