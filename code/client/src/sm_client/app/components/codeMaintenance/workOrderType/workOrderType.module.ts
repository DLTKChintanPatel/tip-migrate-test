import {NgModule} from "@angular/core";
import {CommonModule} from "@angular/common";
import {} from "@uirouter/angular";
import {WorkOrderTypeQueryModule} from "./workOrderTypeQuery/workOrderTypeQuery.module";
import {WorkOrderTypeListModule} from "./workOrderTypeList/workOrderTypeList.module";
import {WorkOrderTypeFormViewModule} from "./workOrderTypeFormView/workOrderTypeFormView.module";
import {workOrderTypeState} from "./workOrderType.state";
import {WorkOrderType} from "./workOrderType.component";

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        WorkOrderTypeQueryModule,
        WorkOrderTypeListModule,
        WorkOrderTypeFormViewModule
    ],
    declarations: [WorkOrderType],
    
})

class WorkOrderTypeModule { }

export { WorkOrderTypeModule };