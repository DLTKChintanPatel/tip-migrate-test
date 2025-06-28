import {NgModule} from "@angular/core";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";
import {UIRouterModule} from "@uirouter/angular";
import {workOrderTypeListState} from "./workOrderTypeList.state";
import {WorkOrderTypeList} from "./workOrderTypeList.component";

@NgModule({
    imports: [
        GridModule,
        UIRouterModule.forChild({
            states: [
                workOrderTypeListState
            ]
        }),
    ],
    declarations: [WorkOrderTypeList]
})
class WorkOrderTypeListModule { }

export { WorkOrderTypeListModule };