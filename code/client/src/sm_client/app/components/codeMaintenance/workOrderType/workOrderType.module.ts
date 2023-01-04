import {NgModule} from "@angular/core";
import {CommonModule} from "@angular/common";
import {UIRouterModule} from "@uirouter/angular";
import {WorkOrderTypeQueryModule} from "./workOrderTypeQuery/workOrderTypeQuery.module";
import {WorkOrderTypeListModule} from "./workOrderTypeList/workOrderTypeList.module";
import {WorkOrderTypeFormViewModule} from "./workOrderTypeFormView/workOrderTypeFormView.module";
import {workOrderTypeState} from "./workOrderType.state";
import {WorkOrderType} from "./workOrderType.component";

@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                workOrderTypeState
            ]
        }),
        WorkOrderTypeQueryModule,
        WorkOrderTypeListModule,
        WorkOrderTypeFormViewModule
    ],
    declarations: [WorkOrderType],
    entryComponents: [],
})

class WorkOrderTypeModule { }

export { WorkOrderTypeModule };