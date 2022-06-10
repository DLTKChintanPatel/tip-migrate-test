import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { ProductGroup } from "./productGroup.component";
import { ProductGroupState} from './productGroup.state';
import { ProductGroupFormViewModule } from "../productGroup/productGroupFormView/productGroupFormView.module";
import { ProductGroupListModule } from "../productGroup/productGroupList/productGroupList.module";
import { ProductGroupQueryModule } from "../productGroup/productGroupQuery/productGroupQuery.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        ProductGroupState
      ]
    }),
    ProductGroupFormViewModule,
    ProductGroupListModule,
    ProductGroupQueryModule
  ],
  declarations: [ ProductGroup ],
  entryComponents: []
})
class ProductGroupModule { }

export { ProductGroupModule };