import { NgModule } from "@angular/core";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";
// MIGRATION: State import disabled
// import {departmentListState} from [state file];
import {DepartmentList} from './departmentList.component';

@NgModule({
    imports: [
        GridModule,
        // MIGRATION: Angular Router will be configured separately
    ],
    declarations: [DepartmentList],})
class DepartmentListModule { }

export { DepartmentListModule };