import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { SupplierFindFormModule } from "../../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { RiAssociatedSubTierSuppliersListing } from "./riAssociatedSubTierSuppliersListing.component";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule, 
    SupplierFindFormModule
],
  declarations: [RiAssociatedSubTierSuppliersListing],
  entryComponents: [],
  exports:[RiAssociatedSubTierSuppliersListing]
})
export class RIAssociatedSubTierSuppliersListingModule { }


