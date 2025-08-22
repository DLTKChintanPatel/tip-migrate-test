import { NgModule } from "@angular/core";
import {GridModule} from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
// MIGRATION: State import disabled
// import {workOrderTypeListState} from [state file];
import {WorkOrderTypeList} from './workOrderTypeList.component';

@NgModule({
    imports: [
        GridModule,
        WorkOrderTypeList,
    ],
})
class WorkOrderTypeListModule { }

export { WorkOrderTypeListModule };