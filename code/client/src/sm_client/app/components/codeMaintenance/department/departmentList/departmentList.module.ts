import {NgModule} from "@angular/core";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";
import {} from "@uirouter/angular";
import {departmentListState} from "./departmentList.state";
import {DepartmentList} from "./departmentList.component";

@NgModule({
    imports: [
        GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [DepartmentList]
})
class DepartmentListModule { }

export { DepartmentListModule };