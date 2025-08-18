import {NgModule} from "@angular/core";
import {CommonModule} from "@angular/common";
import {} from "@uirouter/angular";
import {ProductSubgroup} from "./productSubgroup.component";
import {productSubgroupState} from "./productSubgroup.state";
import {ProductSubgroupQueryModule} from "./productSubgroupQuery/productSubgroupQuery.module";
import {ProductSubgroupListModule} from "./productSubgroupList/productSubgroupList.module";
import {ProductSubgroupFormViewModule} from "./productSubgroupFormView/productSubgroupFormView.module";

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        ProductSubgroupQueryModule,
        ProductSubgroupListModule,
        ProductSubgroupFormViewModule
    ],
    declarations: [ProductSubgroup],
    
})

class ProductSubgroupModule { }

export { ProductSubgroupModule };