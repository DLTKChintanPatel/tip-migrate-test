import { NgModule } from "@angular/core";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";
// MIGRATION: State import disabled
// import {productSubgroupListState} from [state file];
import {ProductSubgroupList} from './productSubgroupList.component';

@NgModule({
    imports: [
        GridModule,
        // MIGRATION: Angular Router will be configured separately
    ],
    declarations: [ProductSubgroupList],})
class ProductSubgroupListModule { }

export { ProductSubgroupListModule };