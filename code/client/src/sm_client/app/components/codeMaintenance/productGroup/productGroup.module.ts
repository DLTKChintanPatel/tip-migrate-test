import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { ProductGroup } from "./productGroup.component";
import { ProductGroupState} from './productGroup.state';
import { ProductGroupFormViewModule } from "../productGroup/productGroupFormView/productGroupFormView.module";
import { ProductGroupListModule } from "../productGroup/productGroupList/productGroupList.module";
import { ProductGroupQueryModule } from "../productGroup/productGroupQuery/productGroupQuery.module";
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    ProductGroupFormViewModule,
    ProductGroupListModule,
    ProductGroupQueryModule
  ],
  declarations: [ ProductGroup ],
  
})
class ProductGroupModule { }

export { ProductGroupModule };