import {NgModule} from "@angular/core";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";
import {UIRouterModule} from "@uirouter/angular";
import {productSubgroupListState} from "./productSubgroupList.state";
import {ProductSubgroupList} from "./productSubgroupList.component";

@NgModule({
    imports: [
        GridModule,
        UIRouterModule.forChild({
            states: [
                productSubgroupListState
            ]
        }),
    ],
    declarations: [ProductSubgroupList]
})
class ProductSubgroupListModule { }

export { ProductSubgroupListModule };