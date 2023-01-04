import {NgModule} from "@angular/core";
import {CommonModule} from "@angular/common";
import {UIRouterModule} from "@uirouter/angular";
import {DepartmentQueryModule} from "./departmentQuery/departmentQuery.module";
import {DepartmentListModule} from "./departmentList/departmentList.module";
import {DepartmentFormViewModule} from "./departmentFormView/departmentFormView.module";
import {Department} from "./department.component";
import {departmentState} from "./department.state";

@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                departmentState
            ]
        }),
        DepartmentQueryModule,
        DepartmentListModule,
        DepartmentFormViewModule
    ],
    declarations: [Department],
    entryComponents: [],
})

class DepartmentModule { }

export { DepartmentModule };