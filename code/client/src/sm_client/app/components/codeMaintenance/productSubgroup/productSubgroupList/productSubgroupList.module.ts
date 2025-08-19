import {NgModule} from "@angular/core";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";
import {} from "@uirouter/angular";
import {productSubgroupListState} from "./productSubgroupList.state";
import {ProductSubgroupList} from "./productSubgroupList.component";

@NgModule({
    imports: [
        GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ProductSubgroupList]
})
class ProductSubgroupListModule { }

export { ProductSubgroupListModule };