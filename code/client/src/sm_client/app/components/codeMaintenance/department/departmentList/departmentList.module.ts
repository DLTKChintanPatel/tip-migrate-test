import {NgModule} from "@angular/core";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";
import {UIRouterModule} from "@uirouter/angular";
import {departmentListState} from "./departmentList.state";
import {DepartmentList} from "./departmentList.component";

@NgModule({
    imports: [
        GridModule,
        UIRouterModule.forChild({
            states: [
                departmentListState
            ]
        }),
    ],
    declarations: [DepartmentList]
})
class DepartmentListModule { }

export { DepartmentListModule };