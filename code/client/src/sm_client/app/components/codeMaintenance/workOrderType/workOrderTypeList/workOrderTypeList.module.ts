import {NgModule} from "@angular/core";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";
import {} from "@uirouter/angular";
import {workOrderTypeListState} from "./workOrderTypeList.state";
import {WorkOrderTypeList} from "./workOrderTypeList.component";

@NgModule({
    imports: [
        GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [WorkOrderTypeList]
})
class WorkOrderTypeListModule { }

export { WorkOrderTypeListModule };