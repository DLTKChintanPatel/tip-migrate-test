import {Ng2StateDeclaration} from "@uirouter/angular";
import {DepartmentList} from "./departmentList.component";

export const departmentListState: Ng2StateDeclaration = {
    name: "app.codemaintenance.department.departmentlist",
    url: "/departmentlist",
    component: DepartmentList
};