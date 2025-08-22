import { NgModule } from "@angular/core";
import {GridModule} from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
// MIGRATION: State import disabled
// import {departmentListState} from [state file];
import {DepartmentList} from './departmentList.component';

@NgModule({
    imports: [
        GridModule,
        DepartmentList,
    ],
})
class DepartmentListModule { }

export { DepartmentListModule };