import {NgModule} from "@angular/core";
import {CommonModule} from "@angular/common";
import {WorkOrderTypeQueryModule} from "./workOrderTypeQuery/workOrderTypeQuery.module";
import {WorkOrderTypeListModule} from "./workOrderTypeList/workOrderTypeList.module";
import {WorkOrderTypeFormViewModule} from "./workOrderTypeFormView/workOrderTypeFormView.module";
// MIGRATION: State import disabled
// import {workOrderTypeState} from [state file];
import {WorkOrderType} from './workOrderType.component';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        WorkOrderTypeQueryModule,
        WorkOrderTypeListModule,
        WorkOrderTypeFormViewModule
    ],
    declarations: [WorkOrderType],
    
})

class WorkOrderTypeModule { }

export { WorkOrderTypeModule };