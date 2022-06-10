import {NgModule} from "@angular/core";
import {CommonModule} from "@angular/common";
import {UIRouterModule} from "@uirouter/angular";
import {ProductSubgroup} from "./productSubgroup.component";
import {productSubgroupState} from "./productSubgroup.state";
import {ProductSubgroupQueryModule} from "./productSubgroupQuery/productSubgroupQuery.module";
import {ProductSubgroupListModule} from "./productSubgroupList/productSubgroupList.module";
import {ProductSubgroupFormViewModule} from "./productSubgroupFormView/productSubgroupFormView.module";

@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                productSubgroupState
            ]
        }),
        ProductSubgroupQueryModule,
        ProductSubgroupListModule,
        ProductSubgroupFormViewModule
    ],
    declarations: [ProductSubgroup],
    entryComponents: [],
})

class ProductSubgroupModule { }

export { ProductSubgroupModule };