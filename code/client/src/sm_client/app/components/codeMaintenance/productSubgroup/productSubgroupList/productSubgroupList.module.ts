import { NgModule } from "@angular/core";
import {GridModule} from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
// MIGRATION: State import disabled
// import {productSubgroupListState} from [state file];
import {ProductSubgroupList} from './productSubgroupList.component';

@NgModule({
    imports: [
        GridModule,
        ProductSubgroupList,
    ],
})
class ProductSubgroupListModule { }

export { ProductSubgroupListModule };