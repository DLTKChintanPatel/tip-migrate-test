import {NgModule} from "@angular/core";
import {CommonModule} from "@angular/common";
import {ProductSubgroup} from "./productSubgroup.component";
// MIGRATION: State import disabled
// import {productSubgroupState} from [state file];
import {ProductSubgroupQueryModule} from "./productSubgroupQuery/productSubgroupQuery.module";
import {ProductSubgroupListModule} from "./productSubgroupList/productSubgroupList.module";
import {ProductSubgroupFormViewModule} from './productSubgroupFormView/productSubgroupFormView.module';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        ProductSubgroupQueryModule,
        ProductSubgroupListModule,
        ProductSubgroupFormViewModule
    ],
    declarations: [ProductSubgroup],
    
})

class ProductSubgroupModule { }

export { ProductSubgroupModule };